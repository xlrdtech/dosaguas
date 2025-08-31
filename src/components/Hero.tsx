import Link from 'next/link';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-primary-50 to-secondary-50 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          
          {/* Hero Content */}
          <div className="lg:pr-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight mb-6">
              Pure Water, 
              <span className="text-primary-500"> Pure Life</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Experience the difference of premium water filtration technology. 
              Our advanced purification systems deliver clean, safe, and great-tasting 
              water for your home and business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link 
                href="/products" 
                className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors text-center"
              >
                Shop Products
              </Link>
              <Link 
                href="/contact" 
                className="border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors text-center"
              >
                Get Free Quote
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-500 mb-2">15+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-500 mb-2">50k+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-500 mb-2">99%</div>
                <div className="text-sm text-gray-600">Satisfaction Rate</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-12 lg:mt-0">
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="space-y-4">
                    <div className="h-4 bg-primary-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-32 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                      <div className="text-white text-lg font-semibold">
                        🚰 Premium Filtration
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-8 bg-green-200 rounded flex items-center justify-center text-green-800 text-sm font-medium">
                        ✓ Certified Safe
                      </div>
                      <div className="h-8 bg-blue-200 rounded flex items-center justify-center text-blue-800 text-sm font-medium">
                        ✓ 99.9% Pure
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                FREE Installation!
              </div>
              <div className="absolute -bottom-4 -left-4 bg-green-400 text-green-900 px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                5 Year Warranty
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
