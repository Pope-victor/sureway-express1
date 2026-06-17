import { Link } from "react-router-dom";

function Hero() {
return ( <section className="relative min-h-screen overflow-hidden">

  {/* Video Background */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source
      src="/videos/logistics.mp4"
      type="video/mp4"
    />
  </video>

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/70"></div>

  {/* Main Content */}
  <div className="relative z-10 min-h-screen flex items-center">

    <div className="max-w-7xl mx-auto px-6 w-full">

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <span className="inline-block bg-blue-900 text-white px-4 py-2 rounded-full text-sm tracking-widest uppercase mb-8">
            Swiss Logistics Excellence
          </span>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
            Global Logistics
            <br />
            Built Around
            <br />
            Reliability
          </h1>

          <p className="text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
            SureWay Express delivers international
            courier, freight forwarding, warehousing,
            customs clearance and supply chain solutions
            for businesses and individuals worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">

            <a
              href="#tracking-search"
              className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold transition text-center"
            >
              Track Shipment
            </a>

            <Link
              to="/quote"
              className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-lg font-semibold transition text-center"
            >
              Request Quote
            </Link>

          </div>

        </div>

        {/* Right Side */}
        <div className="hidden lg:block">

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-10">

            <h3 className="text-white text-2xl font-bold mb-8">
              Operational Capabilities
            </h3>

            <div className="space-y-6">

              <div className="border-b border-white/10 pb-4">
                <h4 className="text-white font-semibold mb-2">
                  International Freight
                </h4>

                <p className="text-gray-300">
                  Air, road and sea freight solutions
                  connecting major global markets.
                </p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <h4 className="text-white font-semibold mb-2">
                  Warehousing & Distribution
                </h4>

                <p className="text-gray-300">
                  Secure inventory management and
                  fulfillment operations.
                </p>
              </div>

              <div className="border-b border-white/10 pb-4">
                <h4 className="text-white font-semibold mb-2">
                  Real-Time Tracking
                </h4>

                <p className="text-gray-300">
                  Complete visibility throughout the
                  shipment lifecycle.
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-2">
                  Customs Expertise
                </h4>

                <p className="text-gray-300">
                  Streamlined international clearance
                  processes for faster deliveries.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

  {/* Bottom Fade */}
  <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent"></div>

</section>

);
}

export default Hero;