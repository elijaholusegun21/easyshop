import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../app/store";
import { removeFromCart, addToCart, decreaseQty } from "../features/cart/cartSlice";
import { Trash2, Plus, Minus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart.cartItems);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (sum: number, item) => sum + item.price * item.qty,
    0
  );

  const handleIncrease = (id: number) => {
    const item = cart.find((i) => i.id === id);
    if (item) {
      dispatch(addToCart(item));
    }
  };

  const handleDecrease = (id: number) => {
    dispatch(decreaseQty(id));
  };

  const handleRemove = (id: number) => {
    dispatch(removeFromCart(id));
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 mt-16 font-roboto">
        <h2 className="text-2xl font-bold text-gray-700">🛒 Your cart is empty</h2>
        <p className="text-gray-500 mt-2">Start shopping to fill it up!</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 mt-16 font-roboto">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Your Cart</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="md:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center bg-white p-4 rounded-lg shadow-md"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain bg-gray-100 p-2 rounded"
              />
              <div className="ml-4 flex-1">
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-500">${item.price}</p>
                <div className="flex items-center mt-2 space-x-3">
                  <button
                    onClick={() => handleDecrease(item.id)}
                    className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-medium">{item.qty}</span>
                  <button
                    onClick={() => handleIncrease(item.id)}
                    className="p-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="font-bold text-gray-800">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Shipping</span>
            <span className="text-green-500">Free</span>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
