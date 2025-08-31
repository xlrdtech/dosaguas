const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "Premium Home Filter",
      description: "Advanced 5-stage filtration system for crystal clear water",
      price: "$299",
      features: ["5-Stage Filtration", "Easy Installation", "1 Year Warranty"],
      image: "🏠"
    },
    {
      id: 2,
      name: "Commercial Purifier",
      description: "Heavy-duty water purification for businesses",
      price: "$899",
      features: ["Industrial Grade", "High Capacity", "24/7 Support"],
      image: "��"
    },
    {
      id: 3,
      name: "Portable Filter",
      description: "Compact and portable water filter for on-the-go",
      price: "$89",
      features: ["Lightweight", "Battery Powered", "Travel Friendly"],
      image: "🚗"
    }
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our premium water filtration solutions designed for every need
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="card hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{product.image}</div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="text-2xl font-bold text-primary-500 mb-4">
                  {product.price}
                </div>
              </div>

              <ul className="space-y-2 mb-6">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="btn-primary w-full">
                Learn More
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-secondary">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
