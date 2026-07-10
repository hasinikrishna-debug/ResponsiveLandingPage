function Testimonials() {
  const reviews = [
    {
      name: "John Smith",
      role: "Business Owner",
      review:
        "Excellent service! The team built a modern and responsive website for my business.",
    },
    {
      name: "Emily Johnson",
      role: "Startup Founder",
      review:
        "Professional, creative, and delivered everything on time. Highly recommended!",
    },
    {
      name: "Michael Brown",
      role: "Freelancer",
      review:
        "Amazing experience! The website looks fantastic and works perfectly on all devices.",
    },
  ];

  return (
    <section id="testimonials" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">What Our Clients Say</h2>

        <div className="row">
          {reviews.map((review, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={index}>
              <div className="testimonial-card p-4 h-100">
                <p className="text-muted">"{review.review}"</p>

                <hr />

                <h5>{review.name}</h5>

                <small className="text-primary">{review.role}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;