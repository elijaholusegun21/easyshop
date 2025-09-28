import { ShieldCheck, Users, Lightbulb } from "lucide-react";

const AboutUs = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-500 via-teal-500 to-green-400 text-white py-20 mt-16 font-kanit">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About EasyShop</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Shopping made simple, fun, and stress-free. At EasyShop, we’re not
            just another store — we’re your trusted partner for everything from
            fashion to gadgets. Discover, shop, and enjoy convenience at your
            fingertips.
          </p>
        </div>
      </section>

      {/* Mission / Vision Section */}
      <section className="container mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center font-kanit">
        {/* Left Image */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="Shopping experience"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-4xl font-bold text-blue-600 mb-6">Who We Are</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            EasyShop was born with a mission: to make online shopping
            accessible, affordable, and enjoyable for everyone. From smooth
            navigation to fast delivery, we craft an experience that feels
            effortless — because shopping shouldn’t be stressful.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-teal-600 mb-2">Our Mission</h3>
              <p className="text-gray-600">
                To deliver convenience, affordability, and joy in every order.
              </p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-teal-600 mb-2">Our Vision</h3>
              <p className="text-gray-600">
                To be the go-to marketplace where technology meets convenience
                and trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-16 font-kanit">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-12">
            What Drives EasyShop
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-lg transition">
               <ShieldCheck
                 size={56}
                 className="mx-auto text-blue-500 mb-4 transition-transform duration-300 hover:scale-110 hover:text-blue-600"
               />
              <h3 className="text-xl font-semibold text-teal-600 mb-2">Trust</h3>
              <p className="text-gray-600">
                Every product, every step — we earn your confidence through
                transparency and reliability.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-lg transition">
               <Users
                 size={56}
                 className="mx-auto text-green-500 mb-4 transition-transform duration-300 hover:scale-110 hover:text-green-600"
               />
              <h3 className="text-xl font-semibold text-teal-600 mb-2">Customer First</h3>
              <p className="text-gray-600">
                You are at the heart of everything we do — from product
                selection to post-delivery support.
              </p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-lg transition">
              <Lightbulb
                size={56}
                className="mx-auto text-yellow-500 mb-4 transition-transform duration-300 hover:scale-110 hover:text-yellow-600"
              />
              <h3 className="text-xl font-semibold text-teal-600 mb-2">Innovation</h3>
              <p className="text-gray-600">
                We embrace new ideas and technology to keep your shopping
                experience fresh and seamless.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-gradient-to-r from-teal-500 to-blue-500 text-white py-20 font-kanit">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose EasyShop?
          </h2>
          <p className="max-w-2xl mx-auto text-lg leading-relaxed">
            Because we put you first. With secure payments, fast delivery, and
            unbeatable deals, we’re redefining how online shopping should feel —
            simple, safe, and satisfying.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
