import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact">

      <h1>Contact Us</h1>

      <p>
        We'd love to hear from you. Fill out the form below and we'll get back
        to you soon.
      </p>

      <form>

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea
          rows="6"
          placeholder="Your Message"
        ></textarea>

        <button>Send Message</button>

      </form>

    </section>
  );
}

export default Contact;