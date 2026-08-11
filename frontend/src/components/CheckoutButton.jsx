import React from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51S6xN5PNVdeQABvJkfBhCpSlg29vOk7yY5FwaOpvPhqVG1HBEecvFC0bpXqxN3x0JDJ1e83Ct9yU2IlEdT8mAEgZ00MD5Jlhwh"); // publishable key

const CheckoutButton = () => {
  const handleCheckout = async () => {
    const res = await fetch("http://localhost:4000/api/payment/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    const stripe = await stripePromise;
    stripe.redirectToCheckout({ sessionId: data.id });
  };

  return <button onClick={handleCheckout}>Pay $20</button>;
};

export default CheckoutButton;
