import { NextPage } from 'next';
import Head from 'next/head';
import Header from '../components/Header';
import Footer from '../components/Footer';

const FAQPage: NextPage = () => {
  const faqs = [
    {
      question: "How often should I replace my water filter?",
      answer: "Filter replacement frequency depends on your usage and water quality. Generally, we recommend replacing filters every 6-12 months. Our systems include monitoring that alerts you when replacement is needed."
    },
    {
      question: "Is professional installation required?",
      answer: "While some of our portable units can be self-installed, we highly recommend professional installation for home and commercial systems to ensure optimal performance and warranty coverage."
    },
    {
      question: "What contaminants do your filters remove?",
      answer: "Our advanced filtration systems remove 99.9% of common contaminants including chlorine, lead, bacteria, viruses, pesticides, and other harmful substances. Each system comes with detailed performance data."
    },
    {
      question: "Do you offer financing options?",
      answer: "Yes, we offer flexible financing options including 0% APR for qualified customers. Contact us to learn more about payment plans that fit your budget."
    },
    {
      question: "What's included in your warranty?",
      answer: "Our comprehensive 5-year warranty covers all parts, labor, and performance guarantees. We also provide ongoing maintenance and 24/7 customer support."
    },
    {
      question: "How do I know if I need a water filtration system?",
      answer: "We offer free water testing to assess your water quality. Common signs include bad taste, odor, discoloration, or concerns about contaminants in your area."
    },
    {
      question: "Can you service systems from other companies?",
      answer: "Yes, our certified technicians can service and maintain most brands of water filtration systems. Contact us for a system evaluation."
    },
    {
      question: "What areas do you serve?",
      answer: "We serve the entire metropolitan area and surrounding counties. Contact us to confirm service availability in your specific location."
    }
  ];

  return (
    <>
      <Head>
        <title>FAQ - Water Filtration Questions & Answers | Dosaaguas</title>
        <meta name="description" content="Find answers to common questions about water filtration systems, installation, maintenance, and our services. Expert advice from Dosaaguas." />
        <meta name="keywords" content="water filter FAQ, filtration questions, installation help, maintenance tips" />
        <link rel="canonical" href="https://dosaaguas.com/faq" />
      </Head>

      <Header />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-primary-50 py-16">
          <div className="container-custom">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Find answers to common questions about our water filtration systems and services
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <details key={index} className="card">
                    <summary className="font-heading font-semibold text-lg text-gray-900 cursor-pointer hover:text-primary-600 transition-colors">
                      {faq.question}
                    </summary>
                    <div className="mt-4 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>

              {/* Still Have Questions */}
              <div className="mt-16 text-center p-8 bg-gray-50 rounded-lg">
                <h2 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                  Still Have Questions?
                </h2>
                <p className="text-gray-600 mb-6">
                  Our water treatment experts are here to help with any questions not covered here.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="btn-primary">
                    Contact Support
                  </button>
                  <button className="btn-secondary">
                    Schedule Consultation
                  </button>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="mt-12 grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <div className="text-2xl mb-3">📞</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                  <p className="text-sm text-gray-500">Mon-Fri: 8AM-6PM</p>
                </div>
                
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <div className="text-2xl mb-3">✉️</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
                  <p className="text-gray-600">info@dosaaguas.com</p>
                  <p className="text-sm text-gray-500">24hr response time</p>
                </div>
                
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <div className="text-2xl mb-3">💬</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
                  <p className="text-gray-600">Chat with support</p>
                  <p className="text-sm text-gray-500">Available now</p>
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

export default FAQPage;
