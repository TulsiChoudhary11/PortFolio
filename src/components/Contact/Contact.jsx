import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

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
    } catch (error) {
      setError(true);
      console.error("Error sending email:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#050505] py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">

        {/* ================= HEADER ================= */}

        <div className="text-center mb-14 md:mb-16">

          <p
            className="
              text-orange-500
              text-xs
              md:text-sm
              font-semibold
              uppercase
              tracking-[0.3em]
              mb-3
            "
          >
            Contact Me
          </p>

          <h2
            className="
              text-3xl
              md:text-5xl
              font-bold
              text-white
            "
          >
            Get in{" "}
            <span className="text-orange-500">
              Touch
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mt-5">

            <span className="w-10 h-px bg-orange-500/40" />

            <span className="w-2 h-2 rounded-full bg-orange-500" />

            <span className="w-10 h-px bg-orange-500/40" />

          </div>

          <p
            className="
              max-w-2xl
              mx-auto
              mt-6
              text-sm
              md:text-base
              text-gray-500
              leading-7
            "
          >
            Have a project in mind, want to collaborate, or simply
            want to connect? Feel free to send me a message.
          </p>

        </div>

        {/* ================= MAIN CONTENT ================= */}

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">

          {/* ================= CONTACT INFO ================= */}

          <div>

            <p className="text-orange-500 text-xs uppercase tracking-[0.2em] mb-6">
              Let's Connect
            </p>

            <h3
              className="
                text-2xl
                md:text-3xl
                font-bold
                text-white
                leading-tight
                mb-5
              "
            >
              Let's build something
              <span className="block text-gray-500">
                great together.
              </span>
            </h3>

            <p
              className="
                text-gray-500
                text-sm
                leading-7
                max-w-md
                mb-8
              "
            >
              I'm always open to discussing new projects,
              development opportunities and interesting ideas.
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

          {/* ================= FORM ================= */}

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="
              bg-[#0b0b0b]
              border border-white/10
              rounded-xl
              p-6
              md:p-8
            "
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Name */}

              <InputField
                id="name"
                label="Your Name"
                type="text"
                name="name"
                required
              />

              {/* Email */}

              <InputField
                id="email"
                label="Your Email"
                type="email"
                name="email"
                required
              />

            </div>

            {/* Message */}

            <div className="mt-5">

              <label
                htmlFor="message"
                className="
                  block
                  text-gray-400
                  text-sm
                  mb-2
                "
              >
                Message
              </label>

              <textarea
                id="message"
                name="message"
                required
                rows="6"
                placeholder="Write your message..."
                className="
                  w-full
                  bg-white/[0.03]
                  border border-white/10
                  text-gray-300
                  placeholder:text-gray-700
                  rounded-lg
                  px-4
                  py-3
                  text-sm
                  resize-none
                  outline-none
                  focus:border-orange-500/50
                  transition-colors duration-300
                "
              />

            </div>

            {/* Submit */}

            <button
              type="submit"
              disabled={loading}
              className="
                mt-6
                w-full
                flex
                items-center
                justify-center
                gap-2
                bg-orange-500
                hover:bg-orange-600
                disabled:bg-orange-500/50
                text-black
                font-semibold
                text-sm
                py-3
                rounded-lg
                transition-colors duration-300
              "
            >

              {loading ? (
                <>
                  <span
                    className="
                      w-4
                      h-4
                      border-2
                      border-black/30
                      border-t-black
                      rounded-full
                      animate-spin
                    "
                  />

                  Sending...
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  Send Message
                </>
              )}

            </button>

            {/* Success */}

            {success && (
              <div
                className="
                  mt-4
                  px-4
                  py-3
                  rounded-lg
                  border border-green-500/20
                  bg-green-500/5
                  text-green-400
                  text-sm
                  text-center
                "
              >
                Message sent successfully!
              </div>
            )}

            {/* Error */}

            {error && (
              <div
                className="
                  mt-4
                  px-4
                  py-3
                  rounded-lg
                  border border-red-500/20
                  bg-red-500/5
                  text-red-400
                  text-sm
                  text-center
                "
              >
                Something went wrong. Please try again.
              </div>
            )}

          </form>

        </div>

        {/* ================= BOTTOM ================= */}

        <div
          className="
            mt-16
            pt-6
            border-t border-white/10
            text-center
          "
        >
          <p className="text-xs text-gray-600">
            I look forward to hearing from you.
          </p>
        </div>

      </div>
    </section>
  );
};


/* ================================================= */
/* CONTACT DETAIL */
/* ================================================= */

const ContactDetail = ({ icon, title, text }) => {
  return (
    <div className="flex items-center gap-4 group">

      <div
        className="
          w-11
          h-11
          flex-shrink-0
          rounded-lg
          bg-white/[0.03]
          border border-white/10
          flex
          items-center
          justify-center
          text-gray-500
          group-hover:text-orange-500
          group-hover:border-orange-500/30
          transition-all duration-300
        "
      >
        {icon}
      </div>

      <div>

        <h4 className="text-white text-sm font-medium">
          {title}
        </h4>

        <p className="text-gray-500 text-sm mt-1">
          {text}
        </p>

      </div>

    </div>
  );
};


/* ================================================= */
/* INPUT FIELD */
/* ================================================= */

const InputField = ({
  id,
  label,
  type,
  name,
  required,
}) => {
  return (
    <div>

      <label
        htmlFor={id}
        className="
          block
          text-gray-400
          text-sm
          mb-2
        "
      >
        {label}
      </label>

      <input
        type={type}
        id={id}
        name={name}
        required={required}
        className="
          w-full
          bg-white/[0.03]
          border border-white/10
          text-gray-300
          placeholder:text-gray-700
          rounded-lg
          px-4
          py-3
          text-sm
          outline-none
          focus:border-orange-500/50
          transition-colors duration-300
        "
      />

    </div>
  );
};

export default Contact;