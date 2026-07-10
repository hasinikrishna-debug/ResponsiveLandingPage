function Services() {
  const services = [
    {
      title: "Web Design",
      description:
        "Modern, responsive, and visually appealing website designs for businesses.",
      icon: "💻",
    },
    {
      title: "Web Development",
      description:
        "Building fast, secure, and scalable web applications using modern technologies.",
      icon: "🚀",
    },
    {
      title: "UI/UX Design",
      description:
        "Creating intuitive and user-friendly interfaces for an amazing user experience.",
      icon: "🎨",
    },
  ];

  return (
    <section id="services" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">
          Our Services
        </h2>

        <div className="row">
          {services.map((service, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={index}>
              <div className="service-card p-4 text-center h-100">
                <div className="service-icon mb-3">
                  {service.icon}
                </div>

                <h4>{service.title}</h4>

                <p className="text-muted">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services; 