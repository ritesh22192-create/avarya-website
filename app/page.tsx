import EMICalculator from "./EMICalculator";
import Image from "next/image";

export default function Home() {
  return (
    
    <main className="bg-gradient-to-b from-[#02153c] via-[#05235c] to-black text-white min-h-screen">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#02153c]/90 border-b border-yellow-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-yellow-400 font-bold text-2xl">
            AVARYA CAPITAL
          </h1>

          <div className="hidden md:flex gap-8 text-lg">
            <a href="#about" className="hover:text-yellow-400">About</a>
            <a href="#services" className="hover:text-yellow-400">Services</a>
            <a href="#process" className="hover:text-yellow-400">Process</a>
            <a href="#contact" className="hover:text-yellow-400">Contact</a>
          </div>

          <a
            href="#enquiry"
            className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300"
          >
            Apply Now
          </a>
        </div>
      </nav>

      {/* Hero */}
     {/* Hero */}
<section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
  <div className="grid md:grid-cols-2 items-center gap-12">

    {/* Logo Left */}
    <div className="flex justify-center">
      <Image
        src="/logo-transparent.png"
        alt="Avarya Capital"
        width={500}
        height={500}
        priority
        className="drop-shadow-[0_0_35px_rgba(255,215,0,0.4)] hover:scale-105 transition duration-500"
      />
    </div>

    {/* Content Right */}
    <div>
      <span className="inline-block bg-yellow-500/20 text-yellow-300 px-4 py-2 rounded-full text-sm">
        Trusted Financial Solutions
      </span>

      <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">
        Empowering Your
        <span className="block text-yellow-400">
          Business Growth
        </span>
      </h1>

      <p className="mt-6 text-lg text-gray-300">
        Business Loans • MSME Finance • Working Capital • Loan Against Property • Personal Loans
      </p>

      <p className="mt-4 text-gray-400">
        Fast approvals, expert financial guidance and customized loan
        solutions for businesses and individuals.
      </p>

      <div className="flex gap-4 mt-8 flex-wrap">
        <a
          href="#enquiry"
          className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-300"
        >
          Apply Now
        </a>

        <a
          href="tel:9088256235"
          className="border border-yellow-400 px-8 py-4 rounded-xl hover:bg-yellow-400 hover:text-black transition"
        >
          Call Now
        </a>
      </div>
    </div>

  </div>
</section>

{/* Stats Section */}
<section className="max-w-7xl mx-auto px-6 py-12">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

    <div className="bg-slate-900 rounded-2xl p-6 text-center border border-yellow-500/20">
      <h3 className="text-4xl font-bold text-yellow-400">500+</h3>
      <p className="text-gray-300 mt-2">Loans Processed</p>
    </div>

    <div className="bg-slate-900 rounded-2xl p-6 text-center border border-yellow-500/20">
      <h3 className="text-4xl font-bold text-yellow-400">1000+</h3>
      <p className="text-gray-300 mt-2">Happy Clients</p>
    </div>

    <div className="bg-slate-900 rounded-2xl p-6 text-center border border-yellow-500/20">
      <h3 className="text-4xl font-bold text-yellow-400">25+</h3>
      <p className="text-gray-300 mt-2">Banking Partners</p>
    </div>

    <div className="bg-slate-900 rounded-2xl p-6 text-center border border-yellow-500/20">
      <h3 className="text-4xl font-bold text-yellow-400">99%</h3>
      <p className="text-gray-300 mt-2">Customer Satisfaction</p>
    </div>

  </div>
</section>

      {/* Trust Cards */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-4 gap-6">

          {[
            "Fast Approval",
            "Expert Guidance",
            "Transparent Process",
            "Banking Network",
          ].map((item) => (
            <div
              key={item}
              className="bg-slate-900 border border-yellow-500/20 rounded-2xl p-6 text-center"
            >
              <h3 className="text-yellow-400 font-bold text-lg">
                {item}
              </h3>
            </div>
          ))}

        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-5xl mx-auto px-6 py-20 text-center"
      >
        <h2 className="text-4xl font-bold text-yellow-400 mb-8">
          About Avarya Capital
        </h2>

        <p className="text-gray-300 text-lg leading-8">
          Avarya Capital provides reliable financial solutions for businesses
          and individuals. Our goal is to make the loan process simple,
          transparent and efficient through professional support and trusted
          banking partnerships.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Business Loan",
            "MSME Loan",
            "Personal Loan",
            "Loan Against Property",
            "Working Capital",
            "Balance Transfer",
          ].map((service) => (
            <div
              key={service}
              className="bg-slate-900 rounded-2xl border border-yellow-500/20 p-8 hover:border-yellow-400 hover:-translate-y-2 transition" 
            >
              <h3 className="text-xl font-bold text-yellow-400">
                {service}
              </h3>

              <p className="text-gray-400 mt-4">
                Flexible and customized financial support designed to meet
                your requirements.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Why Choose Avarya
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            "Quick Processing",
            "Dedicated Support",
            "Multiple Lending Partners",
            "Customized Solutions",
          ].map((item) => (
            <div
              key={item}
              className="bg-slate-900 p-6 rounded-2xl text-center"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl text-center text-yellow-400 font-bold mb-12">
          Loan Process
        </h2>

        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            "Inquiry",
            "Documentation",
            "Approval",
            "Disbursement",
          ].map((step, index) => (
            <div
              key={step}
              className="bg-slate-900 rounded-2xl p-8 border border-yellow-500/20"
            >
              <div className="text-3xl font-bold text-yellow-400">
                {index + 1}
              </div>
              <div className="mt-3">{step}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Enquiry Form */}
      <section
        id="enquiry"
        className="max-w-4xl mx-auto px-6 py-20"
      >
        <h2 className="text-4xl text-center text-yellow-400 font-bold mb-10">
          Loan Enquiry Form
        </h2>

        <div className="bg-slate-900 rounded-2xl p-8">

          <div className="grid md:grid-cols-2 gap-4">
            <input
              placeholder="Full Name"
              className="bg-slate-800 p-4 rounded-lg"
            />

            <input
              placeholder="Mobile Number"
              className="bg-slate-800 p-4 rounded-lg"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <input
              placeholder="City"
              className="bg-slate-800 p-4 rounded-lg"
            />

            <select className="bg-slate-800 p-4 rounded-lg">
              <option>Business Loan</option>
              <option>MSME Loan</option>
              <option>Personal Loan</option>
              <option>Loan Against Property</option>
              <option>Working Capital</option>
            </select>
          </div>

          <textarea
            rows={4}
            placeholder="Requirement Details"
            className="bg-slate-800 p-4 rounded-lg w-full mt-4"
          />

          <a
            href="https://wa.me/919088256235"
            target="_blank"
            className="block text-center bg-yellow-400 text-black font-bold py-4 rounded-xl mt-5"
          >
            Submit Enquiry
          </a>
        </div>
      </section>
<section className="max-w-7xl mx-auto px-6 py-20">
  <h2 className="text-4xl text-center text-yellow-400 font-bold mb-12">
    Client Testimonials
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-slate-900 p-6 rounded-2xl">
      ⭐⭐⭐⭐⭐
      <p className="mt-4 text-gray-300">
        Fast approval and excellent support throughout the process.
      </p>
      <h4 className="mt-4 text-yellow-400 font-bold">Business Owner</h4>
    </div>

    <div className="bg-slate-900 p-6 rounded-2xl">
      ⭐⭐⭐⭐⭐
      <p className="mt-4 text-gray-300">
        Transparent process and professional guidance.
      </p>
      <h4 className="mt-4 text-yellow-400 font-bold">MSME Client</h4>
    </div>

    <div className="bg-slate-900 p-6 rounded-2xl">
      ⭐⭐⭐⭐⭐
      <p className="mt-4 text-gray-300">
        Got my loan sanctioned faster than expected.
      </p>
      <h4 className="mt-4 text-yellow-400 font-bold">Entrepreneur</h4>
    </div>

  </div>
</section>
      {/* Contact */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <h2 className="text-4xl text-center text-yellow-400 font-bold mb-12">
          Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 p-8 rounded-2xl">
            <h3 className="text-yellow-400 font-bold text-xl mb-4">
              Contact Details
            </h3>

            <p>📞 9088256235</p>
            <p>📞 8777042344</p>

            <p className="mt-4">
              📧 avaryacapital@gmail.com
            </p>

            <p>
              📧 ritesh22192@gmail.com
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl">
            <h3 className="text-yellow-400 font-bold text-xl mb-4">
              Office Address
            </h3>

            <p>
              2B Grant Lane,
              <br />
              1st Floor, Room No. 107,
              <br />
              Kolkata - 700012
            </p>
          </div>

        </div>
        <iframe
  src="https://www.google.com/maps?q=2B+Grant+Lane+Kolkata+700012&output=embed"
  width="100%"
  height="250"
  style={{ border: 0 }}
  loading="lazy"
  className="rounded-xl mt-5"
/>
      </section>
      

      {/* WhatsApp */}
      <a
        href="https://wa.me/919088256235"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-4 rounded-full shadow-lg font-bold"
      >
        WhatsApp
      </a>

      {/* Footer */}
      <footer className="border-t border-yellow-500/20 text-center py-8 text-gray-400">
        © 2026 Avarya Capital. All Rights Reserved.
      </footer>
<EMICalculator />
    </main>
  );
}