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
    <div className="min-h-screen bg-bluum-bg px-4 py-8 sm:px-6 sm:py-10 lg:px-20 lg:py-20">
      <h1 className="mx-auto mb-8 text-center text-[34px] font-semibold leading-tight text-bluum-text sm:text-[40px] lg:text-[48px] lg:mb-6">
        Contact Us
      </h1>

      <div className="mx-auto w-full max-w-[758.33px] rounded-[20px] bg-[#ebebeb] px-4 py-4 sm:px-6 sm:py-6 md:px-12 md:py-10">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:gap-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-[10px] bg-[#fffdfa] px-4 py-3.5 text-[16px] text-bluum-text placeholder:text-[#888] transition-shadow focus:outline-none focus:ring-2 focus:ring-bluum-text/10 sm:px-5 sm:py-4 sm:text-[18px] md:text-[20px]"
            />
            <input
              name="email"
              type="email"
              placeholder="E-mail"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-[10px] bg-[#fffdfa] px-4 py-3.5 text-[16px] text-bluum-text placeholder:text-[#888] transition-shadow focus:outline-none focus:ring-2 focus:ring-bluum-text/10 sm:px-5 sm:py-4 sm:text-[18px] md:text-[20px]"
            />
          </div>

          <textarea
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            className="min-h-[180px] w-full resize-y rounded-[10px] bg-[#fffdfa] px-4 py-4 text-[16px] text-bluum-text placeholder:text-[#888] transition-shadow focus:outline-none focus:ring-2 focus:ring-bluum-text/10 sm:min-h-[220px] sm:px-5 sm:py-4 sm:text-[18px] md:text-[20px]"
          />

          <div className="mt-3 flex justify-center sm:mt-4">
            <button
              type="submit"
              disabled={status.state === "loading"}
              className="w-full rounded-[12px] bg-bluum-footer px-10 py-3.5 text-[16px] font-semibold text-bluum-text transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[220px] sm:text-[18px] md:text-[20px]"
            >
              {status.state === "loading" ? "Sending..." : "Send message"}
            </button>
          </div>

          {status.state === "success" && (
            <p className="mt-2 text-center text-[14px] text-green-700 sm:text-[16px]">
              {status.message}
            </p>
          )}
          {status.state === "error" && (
            <p className="mt-2 text-center text-[14px] text-red-700 sm:text-[16px]">
              {status.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;
