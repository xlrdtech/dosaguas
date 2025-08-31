import { NextPage } from 'next';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ProductsPage: NextPage = () => {
  const products = [
    {
      id: 1,
      name: "Premium Home Filter",
      description: "Advanced 5-stage filtration system for crystal clear water",
      price: "$299",
      features: ["5-Stage Filtration", "Easy Installation", "1 Year Warranty", "99.9% Contaminant Removal"],
      category: "Home",
      rating: 4.8,
      image: "🏠"
    },
    {
      id: 2,
      name: "Commercial Purifier Pro",
      description: "Heavy-duty water purification for businesses and restaurants",
      price: "$899",
      features: ["Industrial Grade", "High Capacity", "24/7 Support", "FDA Compliant"],
      category: "Commercial",
      rating: 4.9,
      image: "🏢"
    },
    {
      id: 3,
      name: "Portable Travel Filter",
      description: "Compact and portable water filter for on-the-go purification",
      price: "$89",
      features: ["Lightweight", "Battery Powered", "Travel Friendly", "USB Rechargeable"],
      category: "Travel",
      rating: 4.7,
      image: "🚗"
    },
    {
      id: 4,
      name: "Whole House System",
      description: "Complete home water treatment solution for all water sources",
      price: "$1,299",
      features: ["Whole House Coverage", "Professional Installation", "5 Year Warranty", "Smart Monitoring"],
      category: "Home",
      rating: 4.9,
      image: "🏡"
    }
  ];

  return (
    <>
      <Head>
        <title>Products - Premium Water Filtration Systems | Dosaaguas</title>
        <meta name="description" content="Explore our complete range of water filtration systems for home, commercial, and travel use. Advanced technology, certified quality." />
        <meta name="keywords" content="water filters, filtration systems, home filters, commercial purifiers, travel filters" />
        <link rel="canonical" href="https://dosaaguas.com/products" />
      </Head>

      <Header />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-primary-50 py-16">
          <div className="container-custom">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
                Our Products
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover our complete range of premium water filtration solutions designed for every need and budget
              </p>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="section-padding">
          <div className="container-custom">
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button className="btn-primary">All Products</button>
              <button className="btn-secondary">Home</button>
              <button className="btn-secondary">Commercial</button>
              <button className="btn-secondary">Travel</button>
            </div>

            {/* Products Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product) => (
                <div key={product.id} className="card hover:shadow-xl transition-shadow duration-300">
                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{product.image}</div>
                    <span className="inline-block bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full mb-2">
                      {product.category}
                    </span>
                    <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    
                    {/* Rating */}
                    <div className="flex items-center justify-center mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={`text-lg ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">({product.rating})</span>
                    </div>

                    <div className="text-2xl font-bold text-primary-500 mb-4">
                      {product.price}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <span className="text-green-500 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2">
                    <button className="btn-primary w-full">
                      View Details
                    </button>
                    <button className="btn-secondary w-full">
                      Get Quote
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="text-center mt-16 p-8 bg-gray-50 rounded-lg">
              <h2 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                Need Help Choosing?
              </h2>
              <p className="text-gray-600 mb-6">
                Our water treatment experts are here to help you find the perfect solution for your needs.
              </p>
              <button className="btn-primary">
                Schedule Free Consultation
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ProductsPage;
