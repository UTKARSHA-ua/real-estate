import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div className="page">

        <h1>About Our Company Name</h1>

        <p className="about-text">
          We are a modern real estate company dedicated to helping people find not just houses,
          but homes they truly belong to. From first-time buyers to experienced investors,
          we guide every client with honesty, transparency, and care.
          <br /><br />
          Over the past 10+ years, we’ve built trust by delivering quality properties,
          smooth transactions, and reliable support at every step of the journey.
        </p>

        <div className="about-cards">

          <div className="about-card">
            <h2>500+</h2>
            <p>Homes Successfully Sold</p>
          </div>

          <div className="about-card">
            <h2>1000+</h2>
            <p>Happy Families Served</p>
          </div>

          <div className="about-card">
            <h2>10+</h2>
            <p>Years of Trusted Experience</p>
          </div>

        </div>

        <div className="mission">
          <h2>Our Mission</h2>

          <p>
            Our mission is to make real estate simple, transparent, and stress-free.
            We aim to connect people with spaces that match their lifestyle, budget, and dreams.
            Whether it’s buying, renting, or investing, we ensure every decision feels confident and secure.
          </p>
        </div>

        <div className="mission">
          <h2>Why Choose Us</h2>

          <p>
            ✔ Verified and trusted property listings<br />
            ✔ Expert guidance at every step<br />
            ✔ Fair pricing with no hidden charges<br />
            ✔ Fast and smooth property deals<br />
            ✔ Customer-first approach
          </p>
        </div>

      </div>

      <Footer />
    </>
  );
}

export default About;