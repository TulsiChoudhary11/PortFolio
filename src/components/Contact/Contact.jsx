
import{ useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import {FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane,} from "react-icons/fa";

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);
    setError(false);

    try {
      await emailjs.sendForm(
        "service_xu4706n",
        "template_b1i18cx",
        formRef.current,
        "xxNaY_M3UkYIPnb__"
      );

      setSuccess(true);
      formRef.current.reset();
    } catch (err) {
      setError(true);
      console.error("Error sending email:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#080D18] py-20 md:py-24">
      <div className="absolute top-20 left-0 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        <div className="text-center mb-14 md:mb-16">
          <p className="text-blue-500 text-xs md:text-sm font-semibold uppercase tracking-[0.3em] mb-3">Contact Me</p>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Get in{" "}
            <span className="text-blue-500">Touch</span>
          </h2>

          <div className="flex items-center justify-center gap-2 mt-5">
            <span className="w-10 h-px bg-blue-500/40" />
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="w-10 h-px bg-blue-500/40" />
          </div>

          <p className="max-w-2xl mx-auto mt-6 text-sm md:text-base text-slate-400 leading-7">
            Have a project in mind, want to collaborate, or simply
            want to connect? Feel free to send me a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
          <div>
            <p className="text-blue-500 text-xs uppercase tracking-[0.2em] mb-6 font-semibold">Let's Connect</p>
            <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-5">
              Let's build something
              <span className="block text-slate-400">great together.</span>
            </h3>

            <p className="text-slate-400 text-sm leading-7 max-w-md mb-8">
              I'm always open to discussing new projects,
              development opportunities and interesting ideas.
              Let's connect and create something meaningful.
            </p>

            <div className="space-y-6">
              <ContactDetail
                icon={<FaEnvelope />}
                title="Email"
                text="choudharytulsi421@gmail.com"
              />

              <ContactDetail
                icon={<FaPhone />}
                title="Phone"
                text="+91 7049298434"
              />

              <ContactDetail
                icon={<FaMapMarkerAlt />}
                title="Location"
                text="Bhopal, India"
              />
            </div>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-[#0D1626] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl shadow-black/20 hover:border-blue-500/30 transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <InputField
                id="name"
                label="Your Name"
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />

              <InputField
                id="email"
                label="Your Email"
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="block text-slate-300 text-sm mb-2 font-medium">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows="6"
                placeholder="Write your message..."
                className="w-full bg-[#080D18] border border-slate-700 text-slate-200 placeholder:text-slate-600 rounded-xl px-4 py-3 text-sm resize-none outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all duration-300"/>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-500/50 text-white font-semibold text-sm py-3.5 rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all duration-300 disabled:cursor-not-allowed">
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  Send Message
                </>
              )}
            </button>

            {success && (
              <div className="mt-4 px-4 py-3 rounded-xl border border-green-500/20 bg-green-500/5 text-green-400 text-sm text-center">
                Message sent successfully!
              </div>
            )}

            {error && (
              <div className="mt-4 px-4 py-3 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-sm text-center">
                Something went wrong. Please try again.
              </div>
            )}
          </form>
        </div>

        <div className="mt-16 pt-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">I look forward to hearing from you.</p>
        </div>
      </div>
    </section>
  );
};

const ContactDetail = ({ icon, title, text }) => {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-[#0D1626] border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-blue-400 group-hover:border-blue-500/40 group-hover:bg-blue-500/10 transition-all duration-300">{icon} </div>
      <div>
        <h4 className="text-white text-sm font-semibold">{title}</h4>
        <p className="text-slate-400 text-sm mt-1 break-all">{text}</p>
      </div>
    </div>
  );
};

const InputField = ({id, label, type, name, required, placeholder,}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-slate-300 text-sm mb-2 font-medium">{label}</label>
      <input
        type={type}
        id={id}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full bg-[#080D18] border border-slate-700 text-slate-200 placeholder:text-slate-600 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all duration-300"/>
    </div>
  );
};

export default Contact;