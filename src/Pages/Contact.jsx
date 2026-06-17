import Navbar from "../components/Navbar";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="page contact-wrapper">

        <h1>Contact Us</h1>
        <h1>hellow</h1>

        <p className="contact-subtitle">
          We’d love to hear from you. Fill out the form below.
        </p>

        <div className="contact-container">

          <div className="contact-right">

            <form className="contact-form">

              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
              <input type="text" placeholder="Subject" />

              <textarea placeholder="Write your message..."></textarea>

              <button type="submit">Send Message</button>

            </form>

          </div>

        </div>

      </div>
    </>
  );
}

export default Contact;