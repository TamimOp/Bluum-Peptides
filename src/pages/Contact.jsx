import { useState } from "react";
import { submitContactForm } from "../api/cf7";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.state === "loading") return;
    setStatus({ state: "loading", message: "" });
    try {
      await submitContactForm(form);
      setStatus({
        state: "success",
        message: "Thanks! Your message has been sent.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        state: "error",
        message: err.message || "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <div className="p-16 lg:p-20 bg-bluum-bg">
      <h1 className="text-center text-[48px] font-semibold text-bluum-text mb-6">
        Contact Us
      </h1>

      <div className="max-w-[758.33px] mx-auto bg-[#ebebeb] rounded-[20px] px-6 py-6 md:px-12 md:py-10">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-[6px] bg-[#fffdfa] text-[20px] text-bluum-text placeholder:text-[#888] focus:outline-none focus:ring-2 focus:ring-bluum-text/10 transition-shadow"
            />
            <input
              name="email"
              type="email"
              placeholder="E-mail"
              value={form.email}
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-[6px] bg-[#fffdfa] text-[20px] text-bluum-text placeholder:text-[#888] focus:outline-none focus:ring-2 focus:ring-bluum-text/10 transition-shadow"
            />
          </div>

          <textarea
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            className="w-full pt-[24px] px-[20px] pb-[8px] rounded-[6px] bg-[#fffdfa] text-[20px] text-bluum-text placeholder:text-[#888] focus:outline-none focus:ring-2 focus:ring-bluum-text/10 transition-shadow resize-y"
          />

          <div className="mt-4 text-center">
            <button
              type="submit"
              disabled={status.state === "loading"}
              className="px-10 py-3.5 rounded-[9px] bg-bluum-footer text-bluum-text text-[20px] font-semibold hover:brightness-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status.state === "loading" ? "Sending..." : "Send message"}
            </button>
          </div>

          {status.state === "success" && (
            <p className="text-center text-green-700 text-[16px] mt-2">
              {status.message}
            </p>
          )}
          {status.state === "error" && (
            <p className="text-center text-red-700 text-[16px] mt-2">
              {status.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;
