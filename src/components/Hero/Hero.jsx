import "./Hero.css";
import profile from "../../assets/profile.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="intro-text">
          WELCOME TO MY PORTFOLIO
        </p>
        
        <h1>
            Hi, I'm <br />
            Srimannarayana
        </h1>

        <p>
          B.Tech IT Student
          <br />
          Golang Developer
        </p>

        <div className="hero-buttons">
            <a href="#contact">
              <button>Contact Me</button>
            </a>
        </div>

      </div>

      <div className="hero-image">
        <img src={profile} alt="Profile" />
      </div>
    </section>
  );
}

export default Hero;