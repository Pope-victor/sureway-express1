import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* COMPANY */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              SureWay Express
            </h3>

            <p className="text-gray-400 mb-4">
              Delivering Confidence Worldwide.
            </p>

            <p className="text-gray-500 text-sm leading-relaxed">
              International courier, freight,
              warehousing and logistics solutions
              trusted by businesses and individuals
              across more than 120 countries.
            </p>

            <div className="mt-5 text-xs text-blue-300">
              Real-Time Tracking • Global Coverage • Secure Delivery
            </div>
          </div>

          {/* HEAD OFFICE */}
          <div>
            <h4 className="font-bold text-lg mb-4">
              Global Headquarters
            </h4>

            <div className="space-y-2 text-gray-400 text-sm">

              <p>
                SureWay Express Global Logistics AG
              </p>

              <p>
                Europaallee 41
              </p>

              <p>
                8004 Zurich
              </p>

              <p>
                Switzerland
              </p>

              <a
                href="tel:+41445550100"
                className="block hover:text-white"
              >
                +41 44 555 0100
              </a>

              <a
                href="mailto:support@surewayexpress.com"
                className="block hover:text-white"
              >
                support@surewayexpress.com
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-bold text-lg mb-4">
              Quick Links
            </h4>

            <div className="flex flex-col gap-3 text-gray-400 text-sm">

              <Link
                to="/"
                className="hover:text-white"
              >
                Home
              </Link>

              <Link
                to="/tracking"
                className="hover:text-white"
              >
                Track Shipment
              </Link>

              <Link
                to="/contact"
                className="hover:text-white"
              >
                Request Quote
              </Link>

              <Link
                to="/dashboard"
                className="hover:text-white"
              >
                Dashboard
              </Link>

              <Link
                to="/notifications"
                className="hover:text-white"
              >
                Notifications
              </Link>

              <Link
                to="/login"
                className="hover:text-white"
              >
                Login
              </Link>
            </div>
          </div>

          {/* GLOBAL NETWORK */}
          <div>
            <h4 className="font-bold text-lg mb-4">
              Regional Hubs
            </h4>

            <div className="space-y-2 text-gray-400 text-sm">

              <p>🇨🇭 Zurich, Switzerland</p>

              <p>🇩🇪 Frankfurt, Germany</p>

              <p>🇳🇬 Lagos, Nigeria</p>

              <p>🇺🇸 Chicago, USA</p>

              <p>🇸🇬 Singapore</p>

              <p>🇦🇪 Dubai, UAE</p>
            </div>

            <div className="mt-5 text-green-400 text-sm">
              Operating 24/7 Worldwide
            </div>
          </div>

        </div>

        {/* TRUST BAR */}
        <div className="border-t border-gray-800 mt-12 pt-8">

          <div className="grid md:grid-cols-3 gap-4 text-center text-sm text-gray-400">

            <div>
              ✓ Secure Logistics
            </div>

            <div>
              ✓ Real-Time Shipment Tracking
            </div>

            <div>
              ✓ International Delivery Network
            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center md:text-left">
            © {year} SureWay Express Global Logistics AG.
            All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5 text-sm text-gray-400">

            <Link
  to="/privacy-policy"
  className="hover:text-white"
>
  Privacy Policy
</Link>

<Link
  to="/terms"
  className="hover:text-white"
>
  Terms & Conditions
</Link>

            <a
              href="#"
              className="hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="hover:text-white"
            >
              Facebook
            </a>

            <a
              href="#"
              className="hover:text-white"
            >
              Instagram
            </a>

            <a
              href="#"
              className="hover:text-white"
            >
              X
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;