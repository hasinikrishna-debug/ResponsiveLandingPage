function Hero() {
  return (
    <section id="home">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6 text-center text-lg-start">

            <span className="badge bg-warning text-dark mb-3 px-3 py-2">
              🚀 Modern Web Solutions
            </span>

            <h1 className="hero-title">
              Build Stunning
              <br />
              Responsive Websites
            </h1>

            <p className="hero-text">
              We create fast, modern, and responsive websites using React,
              Bootstrap, and advanced CSS to deliver exceptional digital
              experiences.
            </p>

            <div className="mt-4">
              <a
                href="#services"
                className="btn btn-warning btn-lg me-3 hero-btn"
              >
                Get Started
              </a>

              <a
                href="#about"
                className="btn btn-outline-light btn-lg hero-btn"
              >
                Learn More
              </a>
            </div>

          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
              alt="Hero"
              className="img-fluid hero-image"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero; 