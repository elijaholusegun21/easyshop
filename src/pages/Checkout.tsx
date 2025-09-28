"use client";
import { useState } from "react";
import { useSelector } from "react-redux";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import type { RootState } from "../app/store";

const stripePromise = loadStripe("pk_test_51S6QIKRlQlXfIeDjpwHKhsVydoBirLmT3sOn5BKgUCK43i75DMUr8N3s2MVDpvq3pJLFYNpekxmAMhfGterR4gZr00Tz6epCnd");

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);
  const [email, setEmail] = useState("");

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    // Here we just simulate client-side "payment"
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
      billing_details: { email },
    });

    if (error) {
      console.error("Payment Error:", error.message);
      alert("Payment failed: " + error.message);
    } else {
      console.log("PaymentMethod:", paymentMethod);
      alert("✅ Payment simulated! (Test mode).");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg w-full bg-white shadow-lg rounded-lg p-6"
    >
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      {/* Cart Summary */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Your Cart</h3>
        <ul className="divide-y divide-gray-200">
          {cartItems.map((item) => (
            <li
              key={item.id}
              className="flex justify-between py-2 text-sm text-gray-700"
            >
              <span>
                {item.title} × {item.qty}
              </span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between font-bold mt-3">
          <span>Total:</span>
          <span>${totalAmount.toFixed(2)}</span>
        </div>
      </div>

      {/* Customer Info */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Stripe Card Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-1">Card Details</label>
        <div className="border rounded px-3 py-2">
          <CardElement />
        </div>
      </div>

      <button
        type="submit"
        disabled={!stripe}
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700"
      >
        Pay ${totalAmount.toFixed(2)}
      </button>

      <p className="mt-4 text-sm text-gray-500 text-center">
        Test card: <strong>4242 4242 4242 4242</strong>, any future date, any CVC.
      </p>
    </form>
  );
}

export default function CheckoutPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
}
