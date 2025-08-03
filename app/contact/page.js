"use client"
import './contact.css'
import React from 'react';

const ContactForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form logic here
    alert('Form submitted!');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">Contact Us</h2>
        
        <input
          type="text"
          placeholder="First name"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md bg-fair-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="text"
          placeholder="Last name"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md bg-fair-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="email"
          placeholder="Email *"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md bg-fair-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="tel"
          placeholder="Phone"
          className="w-full px-4 py-2 border border-gray-300 rounded-md bg-fair-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <textarea
          placeholder="Write a message"
          rows="4"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md bg-fair-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-gray-800 text-white py-2 px-4 rounded-md min-h-[50px] text-2xl hover:bg-gray-700 transition-colors"
        
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
