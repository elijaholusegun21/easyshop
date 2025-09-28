// src/pages/ContactUs.tsx
import { useState } from "react";

const ContactUs = () => {
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xwpnzvee", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSuccess("✅ Your message has been sent successfully!");
        form.reset();
        setTimeout(() => setSuccess(""), 4000);
      } else {
        setSuccess("❌ Oops! Something went wrong. Please try again.");
      }
    } catch{
      setSuccess("❌ Failed to send. Check your connection.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-16 font-kanit">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">
        Contact Us
      </h1>
      <p className="text-center text-gray-600 mb-10">
        Got a question about your order, need help with a product, or just want
        to say hello? Fill out the form below and we’ll get back to you soon.
      </p>

      {success && (
        <div className="bg-green-500 text-white p-3 rounded mb-6 text-center">
          {success}
        </div>
      )}

      {/* ✅ Formspree contact form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 space-y-4"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Message
          </label>
          <textarea
            name="message"
            rows={4}
            required
            className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Send Message
        </button>
      </form>

      {/* Contact Info */}
      <div className="mt-10 text-center space-y-2 text-gray-700">
        <p>
          📍 <strong>Address:</strong> 123 E-Shop Street, Lagos, Nigeria
        </p>
        <p>
          📞 <strong>Phone:</strong> +234 904 435 6522
        </p>
        <p>
          📧 <strong>Email:</strong> support@myshop.com
        </p>
      </div>
    </div>
  );
};

export default ContactUs;
