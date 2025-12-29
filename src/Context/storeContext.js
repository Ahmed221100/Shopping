import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

export default function AppProvider({ children }) {
  const [counter, setCounter] = useState(() => {
    const savedCounter = localStorage.getItem("counter");
    return savedCounter ? JSON.parse(savedCounter) : 0;
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // أي تغيير في counter أو cart يتخزن في localStorage
  useEffect(() => {
    localStorage.setItem("counter", JSON.stringify(counter));
  }, [counter]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ هنا نضيف مراقبة للكارت
  useEffect(() => {
    if (cart.length === 0) {
      setCounter(0);
    } else {
      setCounter(cart.length); // يضمن التوافق مع عدد العناصر
    }
  }, [cart]);

  async function addProductToCart(product) {
    setCart([...cart, product]);
    setCounter(counter + 1);

    await axios.post("https://fakestoreapi.com/carts", {
      userId: 1,
      date: new Date(),
      products: [{ productId: product.id, quantity: 1 }],
    });
  }

  async function removeProductFromCart(productId) {
    const updatedCart = cart.filter((item) => item.id !== productId);
    setCart(updatedCart);
    setCounter(updatedCart.length); // يضمن التوافق مع عدد العناصر

    await axios.delete(`https://fakestoreapi.com/carts/${productId}`);
  }
  async function addCustomUser(customUser) {
  const newUser = {
    id: Date.now(),
    ...customUser
  };
  setCart([newUser]); // نخزن المستخدم الجديد في الكارت
  

  // لو عايز تبعته للـ API كمان
  await axios.post("https://fakestoreapi.com/users", newUser);
}


  const value = {
    counter,
    setCounter,
    cart,
    addProductToCart,
    removeProductFromCart,
    addCustomUser
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
