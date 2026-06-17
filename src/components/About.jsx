function About() {
return ( <section className="py-24 bg-white"> <div className="max-w-7xl mx-auto px-6">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* Image */}
      <div>
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
          alt="Global Logistics"
          className="rounded-2xl shadow-2xl w-full"
        />
      </div>

      {/* Content */}
      <div>

        <span className="text-blue-900 font-semibold uppercase tracking-widest">
          About SureWay Express
        </span>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
          Connecting Global Supply Chains
        </h2>

        <p className="text-gray-600 text-lg mb-6">
          Founded in Switzerland, SureWay Express
          provides integrated logistics, freight,
          warehousing and supply chain solutions
          for businesses and individuals worldwide.
        </p>

        <p className="text-gray-600 mb-8">
          Through our international transportation
          network, advanced tracking technology and
          dedicated logistics professionals, we help
          customers move goods efficiently across
          Europe, North America, Africa, Asia and
          the Middle East.
        </p>

        <div className="grid grid-cols-2 gap-6">

          <div>
            <h3 className="text-4xl font-bold text-blue-900">
              120+
            </h3>

            <p className="text-gray-600">
              Countries Connected
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-900">
              10M+
            </h3>

            <p className="text-gray-600">
              Deliveries Completed
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-900">
              24/7
            </h3>

            <p className="text-gray-600">
              Tracking & Support
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-900">
              99.4%
            </h3>

            <p className="text-gray-600">
              Delivery Success
            </p>
          </div>

        </div>

      </div>

    </div>

  </div>
</section>

);
}

export default About;