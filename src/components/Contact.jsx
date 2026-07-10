import { useState } from "react";

function Contact() {
  const [messageSent, setMessageSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page refresh
    setMessageSent(true);

    // Hide the message after 3 seconds
    setTimeout(() => {
      setMessageSent(false);
    }, 3000);

    // Reset the form
    e.target.reset();
  };

  return (
    <section id="contact" className="py-5">
      <div className="container">

        <h2 className="text-center fw-bold mb-5">
          Contact Us
        </h2>

        <div className="row justify-content-center">

          <div className="col-lg-8">

            <form className="contact-form p-4" onSubmit={handleSubmit}>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address"
                  required
                />
              </div>

              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>

            </form>

            {messageSent && (
              <div className="alert alert-success mt-4 text-center" role="alert">
                ✅ Message sent successfully! Thank you for contacting us.
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact; 