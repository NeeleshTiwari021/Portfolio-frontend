import { useState } from "react";
import { motion } from "framer-motion";
import { sendContactMessage } from "../api/contactApi";

export default function Contact({ contact }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("All fields required");
      return;
    }

    try {
      setLoading(true);

      await sendContactMessage(form);

      setSuccess("✅ Message sent successfully!");
      setForm({ name: "", email: "", message: "" });

    } catch (err) {
      setSuccess("❌ Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 relative bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden"
    >
      {/* Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-purple-500 opacity-20 blur-3xl rounded-full top-0 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>
          <h2 className="text-5xl font-bold mb-6">
            Let’s build something amazing 🚀
          </h2>

          <p className="text-gray-400 mb-6">
            I'm available for freelance projects and collaborations.
            Usually respond within 24 hours.
          </p>

          {/* Contact Info */}
          <div className="space-y-3 text-gray-300">
            <p>📧 {contact.email}</p>
            <p>📱 {contact.phone}</p>
            <p>📍 {contact.location}</p>
          </div>
        </div>

        {/* RIGHT SIDE (FORM) */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="backdrop-blur-xl bg-white/10 border border-white/20 p-8 rounded-2xl shadow-xl"
        >
          <h3 className="text-2xl font-semibold mb-6">
            Send a Message
          </h3>

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded bg-white/10 border border-gray-600 focus:outline-none focus:border-white transition"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded bg-white/10 border border-gray-600 focus:outline-none focus:border-white transition"
          />

          {/* Message */}
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            className="w-full mb-4 p-3 rounded bg-white/10 border border-gray-600 focus:outline-none focus:border-white transition"
          />

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-white text-black font-semibold rounded hover:scale-105 transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {/* Success Message */}
          {success && (
            <p className="text-green-400 mt-4">
              Message sent successfully!
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}