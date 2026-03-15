import {  Send } from "lucide-react";

function ContactForm({
  handleSubmit,
  formData,
  handleChange,
  isSubmitting,
  isSuccess,
  isError,
}: {
  handleSubmit: (e: React.FormEvent) => void;
  formData: { name: string; email: string; message: string };
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  isSubmitting: boolean;
  isSuccess: boolean;
  isError: boolean;
}) {
  return (
    <div>
      <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Your Name"
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="Your Email"
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white"
        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          placeholder="Tell me about your project..."
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white"
        />
        {isSuccess && (
          <p className="text-green-500 text-sm font-bold bg-green-900/20 border border-green-500/50 rounded-lg p-2 text-center">
            Message sent successfully!
          </p>
        )}
        {isError && (
          <p className="text-red-500 text-sm font-bold bg-red-900/20 border border-red-500/50 rounded-lg p-2 text-center">
            Failed to send message. Please try again.
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-cyan-600 text-white rounded-lg font-semibold"
        >
          {isSubmitting ? (
            "Sending..."
          ) : (
            <>
              <Send size={20} />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
export default ContactForm;