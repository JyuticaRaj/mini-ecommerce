import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">

        {/* Page Title */}
        <h1 className="text-3xl font-extrabold text-slate-900 mb-6">
          Your Cart
        </h1>

        {/* Empty Cart */}
        {cart.length === 0 && (
          <p className="text-slate-500">Your cart is empty</p>
        )}

        {/* Cart Items */}
        <div className="space-y-4">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              removeFromCart={removeFromCart}
            />
          ))}
        </div>

        {/* Total Price */}
        {cart.length > 0 && (
          <div className="mt-8 bg-white border rounded-xl p-6 shadow-sm flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-900">
              Total
            </h2>

            <p className="text-2xl font-extrabold text-orange-600">
              ₹{totalPrice}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}