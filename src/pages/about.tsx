import { NextPage } from 'next';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>About Us - 15+ Years of Water Filtration Excellence | Dosaaguas</title>
        <meta name="description" content="Learn about Dosaaguas - your trusted partner in water filtration for over 15 years. Professional installation, maintenance, and support." />
        <meta name="keywords" content="about dosaaguas, water filtration company, experience, professional installation" />
        <link rel="canonical" href="https://dosaaguas.com/about" />
      </Head>

      <Header />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-primary-50 py-16">
          <div className="container-custom">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
                About Dosaaguas
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Your trusted partner in water filtration solutions for over 15 years
              </p>
            </div>
          </div>
        </section>

        {/* Company Story */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <p className="text-gray-600 mb-6">
                  Founded in 2009, Dosaaguas began with a simple mission: to provide families and businesses 
                  with access to clean, safe, and great-tasting water. What started as a small local operation 
                  has grown into a trusted name in water filtration across the region.
                </p>
                <p className="text-gray-600 mb-6">
                  Over the years, we've installed thousands of systems, served countless satisfied customers, 
                  and continuously evolved our technology to meet the highest standards of water purity and safety.
                </p>
                <p className="text-gray-600">
                  Today, we're proud to be your local water treatment experts, combining cutting-edge technology 
                  with personalized service and support.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8">
                <div className="text-center">
                  <div className="text-6xl mb-4">💧</div>
                  <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                    Pure Water, Pure Excellence
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary-500">15+</div>
                      <div className="text-sm text-gray-600">Years</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary-500">50k+</div>
                      <div className="text-sm text-gray-600">Customers</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary-500">99%</div>
                      <div className="text-sm text-gray-600">Satisfaction</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary-500">24/7</div>
                      <div className="text-sm text-gray-600">Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
                Our Mission & Values
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-600">
                  To provide every customer with access to clean, safe, and great-tasting water 
                  through innovative filtration solutions and exceptional service.
                </p>
              </div>

              <div className="card text-center">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-4">
                  Quality First
                </h3>
                <p className="text-gray-600">
                  We use only the highest quality components and cutting-edge technology 
                  to ensure superior water filtration performance.
                </p>
              </div>

              <div className="card text-center">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-heading font-semibold text-gray-900 mb-4">
                  Customer Care
                </h3>
                <p className="text-gray-600">
                  Our customers are at the heart of everything we do. We provide 
                  personalized solutions and ongoing support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
                Why Choose Dosaaguas?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl mb-4">🏆</div>
                <h3 className="font-semibold text-gray-900 mb-2">Certified Excellence</h3>
                <p className="text-sm text-gray-600">ISO 9001, NSF, EPA certified systems</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl mb-4">🔧</div>
                <h3 className="font-semibold text-gray-900 mb-2">Professional Installation</h3>
                <p className="text-sm text-gray-600">Expert technicians, guaranteed work</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl mb-4">🛡️</div>
                <h3 className="font-semibold text-gray-900 mb-2">5-Year Warranty</h3>
                <p className="text-sm text-gray-600">Comprehensive coverage, peace of mind</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl mb-4">📞</div>
                <h3 className="font-semibold text-gray-900 mb-2">24/7 Support</h3>
                <p className="text-sm text-gray-600">Always here when you need us</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-primary-50">
          <div className="container-custom text-center">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">
              Ready to Experience Pure Water?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Dosaaguas for their water filtration needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Get Free Quote
              </button>
              <button className="btn-secondary">
                Contact Us Today
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default AboutPage;
