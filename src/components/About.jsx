function About() {
  return (
    <section id="about" className="py-5">
      <div className="container">

        <div className="row align-items-center">

          {/* Left Image */}
          <div className="col-lg-6 mb-4">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=700"
              alt="About Us"
              className="img-fluid rounded shadow-lg"
            />
          </div>

          {/* Right Content */}
          <div className="col-lg-6">

            <h2 className="fw-bold mb-4">
              About Our Company
            </h2>

            <p className="text-muted">
              We specialize in designing modern, responsive, and user-friendly
              websites. Our team is passionate about creating digital experiences
              that help businesses grow and succeed.
            </p>

            <div className="row mt-4">

              <div className="col-md-6 mb-3">
                <div className="card shadow border-0 h-100">
                  <div className="card-body text-center">
                    <h3 className="text-primary">5+</h3>
                    <p>Years Experience</p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 mb-3">
                <div className="card shadow border-0 h-100">
                  <div className="card-body text-center">
                    <h3 className="text-primary">250+</h3>
                    <p>Happy Clients</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;