const TrustElements = () => {
  const certifications = [
    { name: "ISO 9001", icon: "🏆" },
    { name: "NSF Certified", icon: "✅" },
    { name: "EPA Approved", icon: "🛡️" },
    { name: "FDA Compliant", icon: "🔒" }
  ];

  const testimonials = [
    {
      name: "Maria Garcia",
      role: "Homeowner",
      text: "The water quality improved dramatically after installing their system.",
      rating: 5
    },
    {
      name: "Carlos Rodriguez", 
      role: "Restaurant Owner",
      text: "Excellent service and reliable equipment. Highly recommend!",
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-gray-600">
            Industry certifications and customer testimonials
          </p>
        </div>

        {/* Certifications */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-3">{cert.icon}</div>
              <div className="font-semibold text-gray-900">{cert.name}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
              <div>
                <div className="font-semibold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustElements;
