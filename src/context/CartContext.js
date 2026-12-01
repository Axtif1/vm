"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { PRODUCTS, PROMOTIONS } from "@/data/products";
import { apiRequest } from "@/utils/api";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [products, setProducts] = useState(PRODUCTS);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickAddProduct, setQuickAddProduct] = useState(null);
  const [discountCode, setDiscountCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountError, setDiscountError] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  const refreshProducts = useCallback(async () => {
    try {
      const res = await apiRequest("/products");
      if (res?.success && Array.isArray(res.products) && res.products.length > 0) {
        setProducts(res.products);
        try {
          localStorage.setItem("vmind_admin_products", JSON.stringify(res.products));
        } catch {
          // ignore
        }
        return;
      }
    } catch {
      // Backend offline: fall back to localStorage or static defaults
    }

    try {
      const savedProducts = localStorage.getItem("vmind_admin_products");
      if (savedProducts) {
        const parsed = JSON.parse(savedProducts);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Load from localStorage & sync live products on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("vmind_cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
      const savedCode = localStorage.getItem("vmind_discount_code");
      const savedPercent = localStorage.getItem("vmind_discount_percent");
      if (savedCode && savedPercent) {
        setDiscountCode(savedCode);
        setDiscountPercent(parseFloat(savedPercent) || 0);
      }
    } catch (e) {
      console.error("Failed to load cart from storage", e);
    }
    setIsLoaded(true);

    refreshProducts();

    const handleProductsUpdated = () => refreshProducts();
    window.addEventListener("vmind_products_updated", handleProductsUpdated);
    return () => {
      window.removeEventListener("vmind_products_updated", handleProductsUpdated);
    };
  }, [refreshProducts]);

  // Save to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("vmind_cart", JSON.stringify(cart));
      localStorage.setItem("vmind_discount_code", discountCode);
      localStorage.setItem("vmind_discount_percent", discountPercent.toString());
    } catch (e) {
      console.error("Failed to save cart to storage", e);
    }
  }, [cart, discountCode, discountPercent, isLoaded]);

  const addToCart = (product, size = "L", quantity = 1) => {
    const itemKey = `${product.id}-${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.itemKey === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.itemKey === itemKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          itemKey,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.primaryImage,
          size,
          quantity
        }
      ];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (itemKey) => {
    setCart((prev) => prev.filter((item) => item.itemKey !== itemKey));
  };

  const updateQuantity = (itemKey, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemKey);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.itemKey === itemKey ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyDiscount = async (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) return false;

    try {
      const res = await apiRequest("/coupons/validate", {
        method: "POST",
        body: JSON.stringify({ code: cleanCode })
      });
      if (res?.success && res.coupon) {
        setDiscountCode(res.coupon.code);
        setDiscountPercent(res.coupon.type === "shipping" ? 0 : res.coupon.discount || 0);
        setDiscountError("");
        return true;
      }
    } catch (err) {
      // If server responded with 404/400, show server validation message directly
      if (err.status) {
        setDiscountError(err.message || "Invalid coupon code. Try 'VMIND10'");
        return false;
      }
      // Fallback when backend server is not running
      if (cleanCode === PROMOTIONS.defaultDiscountCode || cleanCode === "VMIND10" || cleanCode === "FIRVT10") {
        setDiscountCode(cleanCode);
        setDiscountPercent(10);
        setDiscountError("");
        return true;
      } else if (cleanCode === "WELCOME20" || cleanCode === "WINTER20") {
        setDiscountCode(cleanCode);
        setDiscountPercent(20);
        setDiscountError("");
        return true;
      } else if (cleanCode === "FIRSTORDER") {
        setDiscountCode("FIRSTORDER");
        setDiscountPercent(15);
        setDiscountError("");
        return true;
      }
      setDiscountError("Invalid coupon code. Try 'VMIND10'");
      return false;
    }
    return false;
  };

  const removeDiscount = () => {
    setDiscountCode("");
    setDiscountPercent(0);
    setDiscountError("");
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const shipping = 0; // Free pan-India prepaid shipping
  const total = Math.max(0, subtotal - discountAmount + shipping);

  return (
    <CartContext.Provider
      value={{
        products,
        refreshProducts,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        discountCode,
        discountPercent,
        discountAmount,
        discountError,
        applyDiscount,
        removeDiscount,
        shipping,
        total,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        quickAddProduct,
        setQuickAddProduct
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
