
"use client";

import { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"}/api/bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      setStatus(result.message);
      setForm({
        name: "",
        email: "",
        phone: "",
        date: "",
        message: "",
      });
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to submit your request."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label className="mb-2 block text-sm">Full Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Enter your full name"
          className="w-full border border-white/20 bg-transparent px-4 py-3 text-white outline-none focus:border-[#c9a96e]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm">Email Address</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="Enter your email"
          className="w-full border border-white/20 bg-transparent px-4 py-3 text-white outline-none focus:border-[#c9a96e]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm">Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
          placeholder="Enter your phone number"
          className="w-full border border-white/20 bg-transparent px-4 py-3 text-white outline-none focus:border-[#c9a96e]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm">Preferred Visit Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
          className="w-full border border-white/20 bg-transparent px-4 py-3 text-white outline-none focus:border-[#c9a96e]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm">Message</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Tell us about your preferred residence..."
          className="w-full border border-white/20 bg-transparent px-4 py-3 text-white outline-none focus:border-[#c9a96e]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#c9a96e] px-6 py-4 text-sm font-semibold tracking-widest text-black transition hover:bg-[#dfc18c] disabled:opacity-50"
      >
        {loading ? "SENDING..." : "REQUEST A PRIVATE VISIT"}
      </button>

      {status && (
        <p role="status" className="text-sm text-[#c9a96e]">
          {status}
        </p>
      )}
    </form>
  );
}
