import { Link } from "react-router-dom";

function CallToAction() {
return ( <section className="py-24 bg-blue-950">

  <div className="max-w-6xl mx-auto px-6">

    <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl">

      <span className="uppercase tracking-widest text-blue-200 font-semibold">
        Start Shipping Today
      </span>

      <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
        Ready To Move Your
        Shipments Worldwide?
      </h2>

      <p className="max-w-3xl mx-auto text-blue-100 text-lg mb-10">
        Whether you need international courier services,
        freight forwarding, warehousing or supply chain
        solutions, SureWay Express is ready to support
        your business.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-4">

        <Link
          to="/quote"
          className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Request A Quote
        </Link>

        <Link
          to="/tracking"
          className="border border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition"
        >
          Track Shipment
        </Link>

        <Link
          to="/contact"
          className="bg-blue-800 px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Contact Us
        </Link>

      </div>

    </div>

  </div>

</section>

);
}

export default CallToAction;