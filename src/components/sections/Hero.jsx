import Button from "../ui/Button";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__overlay"></div>

      <div className="container hero__wrapper">
        <div className="hero__content">
          {/* <span className="hero__eyebrow">☕ Premium Coffee Experience</span> */}

          <h1 className="hero__title">
            Nikmati <span>Senja</span>,
            <br />
            Nikmati Setiap Tegukan
          </h1>

          <p className="hero__subtitle">
            Rasakan aroma kopi pilihan dengan suasana hangat yang menghadirkan
            kenyamanan di setiap momen, baik untuk bekerja maupun menikmati
            waktu santai bersama orang terdekat.
          </p>
        </div>

        <div className="hero__image">
          <img
            src="https://images.unsplash.com/photo-1542372147193-a7aca54189cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29mZmUlMjBzaG9wfGVufDB8fDB8fHww"
            alt="Coffee"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
