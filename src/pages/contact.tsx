import { NextPage } from 'next';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ContactPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Contact Us - Get Expert Water Filtration Advice | Dosaaguas</title>
        <meta name="description" content="Contact our water treatment experts for free consultation, quotes, and support. Professional installation and maintenance services available." />
        <meta name="keywords" content="contact, water filtration consultation, free quote, installation service" />
        <link rel="canonical" href="https://dosaaguas.com/contact" />
      </Head>

      <Header />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-primary-50 py-16">
          <div className="container-custom">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
                Contact Us
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Get in touch with our water treatment experts for personalized advice and solutions
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
                  Send us a Message
                </h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Service Interest
                    </label>
                    <select
                      id="service"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Select a service</option>
                      <option value="home-filtration">Home Filtration System</option>
                      <option value="commercial-purification">Commercial Purification</option>
                      <option value="maintenance">Maintenance Service</option>
                      <option value="consultation">Free Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Tell us about your water filtration needs..."
                    ></textarea>
                  </div>
                  
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      id="privacy"
                      required
                      className="mt-1 mr-3"
                    />
                    <label htmlFor="privacy" className="text-sm text-gray-600">
                      I agree to the <a href="/privacy" className="text-primary-600 hover:underline">Privacy Policy</a> and 
                      consent to being contacted about my inquiry. *
                    </label>
                  </div>
                  
                  <button type="submit" className="btn-primary w-full">
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">
                  Get in Touch
                </h2>
                
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl text-primary-500">📍</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Visit Our Office</h3>
                      <p className="text-gray-600">
                        123 Water Street<br/>
                        Ciudad, Estado 12345
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl text-primary-500">📞</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                      <p className="text-gray-600">
                        <a href="tel:+15551234567" className="hover:text-primary-600">+1 (555) 123-4567</a><br/>
                        Mon-Fri: 8:00 AM - 6:00 PM<br/>
                        Sat: 9:00 AM - 4:00 PM
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl text-primary-500">✉️</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
                      <p className="text-gray-600">
                        <a href="mailto:info@dosaaguas.com" className="hover:text-primary-600">info@dosaaguas.com</a><br/>
                        We respond within 24 hours
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="text-2xl text-primary-500">🚨</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Emergency Service</h3>
                      <p className="text-gray-600">
                        <a href="tel:+15551234567" className="hover:text-primary-600">+1 (555) 123-4567</a><br/>
                        24/7 Emergency Support<br/>
                        Available for existing customers
                      </p>
                    </div>
                  </div>
                </div>

                {/* Service Areas */}
                <div className="mt-12">
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-4">
                    Service Areas
                  </h3>
                  <p className="text-gray-600 mb-4">
                    We proudly serve the following areas:
                  </p>
                  <ul className="text-gray-600 space-y-1">
                    <li>• Metropolitan Area</li>
                    <li>• Surrounding Counties</li>
                    <li>• Commercial Districts</li>
                    <li>• Industrial Zones</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ContactPage;
