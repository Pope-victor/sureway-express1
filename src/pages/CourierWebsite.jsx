import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrackingSearch from "../components/TrackingSearch";
import Services from "../components/Services";
import OperationsGallery from "../components/OperationsGallery";
import About from "../components/About";
import Stats from "../components/Stats";
import Tracking from "../components/Tracking";
import Footer from "../components/Footer";
import ChatBot from "../components/ChatBot";
import IndustrySolutions from "../components/IndustrySolutions";
import GlobalNetwork from "../components/GlobalNetwork";
import WhyChooseUs from "../components/WhyChooseUs";
import NewsInsights from "../components/NewsInsights";
import ComplianceSection from "../components/ComplianceSection";
import Testimonials from "../components/Testimonials";
import CallToAction from "../components/CallToAction";

import { Helmet } from "react-helmet-async";

function CourierWebsite() {
return ( <div className="font-sans bg-white">

  <Helmet>
    <title>
      SureWay Express | Global Logistics & Courier Services
    </title>

    <meta
      name="description"
      content="International courier, freight forwarding, warehousing and logistics services. Track shipments in real time with SureWay Express."
    />
  </Helmet>

  <Navbar />

  {/* Hero */}
  <Hero />

  {/* Tracking Search */}
  <section
    id="tracking-search"
    className="max-w-7xl mx-auto px-6 py-16"
  >
    <div className="bg-white rounded-2xl shadow-xl p-8">

      <h2 className="text-3xl font-bold text-center mb-4">
        Track Your Shipment
      </h2>

      <p className="text-center text-gray-600 mb-8">
        Enter your tracking number to view
        real-time shipment status and delivery updates.
      </p>

      <TrackingSearch />

    </div>
  </section>

  {/* Services */}
  <Services />

  <IndustrySolutions />

  {/* Operations Gallery */}
  <OperationsGallery />

  <GlobalNetwork />

  <WhyChooseUs />

  {/* About */}
  <About />

  {/* Statistics */}
  <Stats />

  <NewsInsights />

  <ComplianceSection />

  <Testimonials />

  {/* Tracking Features */}
  <Tracking />

  <CallToAction />

  {/* AI Assistant */}
  <ChatBot />

  {/* Footer */}
  <Footer />

</div>

);
}

export default CourierWebsite;