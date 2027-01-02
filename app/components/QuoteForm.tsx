
"use client";


import { useState } from "react";
type QuoteFormProps = {
  packageName: string;
  priceAed: number;
};


export default function QuoteForm(
    {
         packageName,
         priceAed,
    }:QuoteFormProps) {

  // Store input values
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("");

  // Store error messages
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    travellers: "",
  });

  // Store success message state
  const [submitted, setSubmitted] = useState(false);

  // Form submit function
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      name: "",
      email: "",
      phone: "",
      date: "",
      travellers: "",
    };

    // Name validation
    if (name.trim() === "") {
      newErrors.name = "Name is required";
    }

    // Email validation
if (email.trim() === "") {
  newErrors.email = "Email is required";
} else if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
) {
  newErrors.email = "Enter a valid email";
}
    // Phone validation
    if (phone.trim() === "") {
      newErrors.phone = "Phone is required";
    } else if (phone.replace(/\D/g, "").length < 9) {
      newErrors.phone = "At least 9 digits required";
    }

    // Date validation
    if (date === "") {
      newErrors.date = "Date is required";
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const selectedDate = new Date(date + "T00:00:00");

      if (selectedDate <= today) {
        newErrors.date = "Date must be after today";
      }
    }

    // Travellers validation
    if (travellers === "") {
      newErrors.travellers = "Travellers are required";
    } else if (
      !Number.isInteger(Number(travellers)) ||
      Number(travellers) < 1 ||
      Number(travellers) > 10
    ) {
      newErrors.travellers = "Enter a whole number between 1 and 10";
    }

    // Update errors
    setErrors(newErrors);

    // Check if there are errors
    const hasErrors = Object.values(newErrors).some(
      (error) => error !== ""
    );

    if (hasErrors) {
      setSubmitted(false);
    } else {
      setSubmitted(true);
    }
  };
  // Calculate total price
  const totalPrice = priceAed * Number(travellers);

  // Thank you page
  if (submitted) {
    return (
      <div className="mx-auto mt-10 max-w-xl rounded-xl bg-white p-8 text-center shadow-md">

        <h2 className="mb-4 text-2xl font-bold text-green-600">
          Thank You!
        </h2>

        <p className="mb-6 text-slate-600">
          Your quote request has been completed successfully.
        </p>

        <div className="space-y-3 text-left text-slate-700">

          <p>
            <strong>Name:</strong> {name}
          </p>

          <p>
            <strong>Package:</strong> {packageName}
          </p>

          <p>
            <strong>Travel Date:</strong> {date}
          </p>

          <p>
            <strong>Travellers:</strong> {travellers}
          </p>

          <p className="text-lg font-bold text-blue-600">
            Total Price: AED {totalPrice.toLocaleString()}
          </p>

        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto mt-10 max-w-xl rounded-xl bg-white p-6 shadow-md">

      <h2 className="mb-6 text-2xl font-bold text-slate-800">
        Request a Quote
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>

        {/* Name */}
        <div>
          <label htmlFor="name" className="mb-2 block font-medium">
            Name
          </label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-lg border border-gray-300 p-3"
          />

          <p className="text-sm text-red-500">
            {errors.name}
          </p>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-2 block font-medium">
            Email
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 p-3"
          />

          <p className="text-sm text-red-500">
            {errors.email}
          </p>
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="mb-2 block font-medium">
            Phone Number
          </label>

          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            className="w-full rounded-lg border border-gray-300 p-3"
          />

          <p className="text-sm text-red-500">
            {errors.phone}
          </p>
        </div>

        {/* Date */}
        <div>
          <label htmlFor="date" className="mb-2 block font-medium">
            Travel Date
          </label>

          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3"
          />

          <p className="text-sm text-red-500">
            {errors.date}
          </p>
        </div>

        {/* Travellers */}
        <div>
          <label htmlFor="travellers" className="mb-2 block font-medium">
            Travellers
          </label>

          <input
           id="travellers"
            type="number"
            min="1"
            max="10"
            step="1"
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            placeholder="Enter number of travellers"
            className="w-full rounded-lg border border-gray-300 p-3"
          />

          <p className="text-sm text-red-500">
            {errors.travellers}
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
        >
          Submit Quote Request
        </button>


      </form>
    </div>
  );
}
