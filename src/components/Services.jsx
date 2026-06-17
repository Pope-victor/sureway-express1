import {
FaShippingFast,
FaPlane,
FaWarehouse,
FaHospital,
FaRoute,
FaBuilding,
} from "react-icons/fa";

function Services() {
const services = [
{
icon: <FaShippingFast size={40} />,
title: "Express Delivery",
description:
"Time-critical domestic and international courier services designed for urgent shipments and guaranteed delivery schedules.",
},
{
icon: <FaPlane size={40} />,
title: "International Freight",
description:
"Comprehensive air, sea and road freight solutions connecting businesses to global markets efficiently.",
},
{
icon: <FaWarehouse size={40} />,
title: "Warehousing & Distribution",
description:
"Secure storage facilities, inventory management and distribution services across strategic logistics hubs.",
},
{
icon: <FaHospital size={40} />,
title: "Medical Logistics",
description:
"Specialized healthcare transportation for pharmaceuticals, laboratory equipment and temperature-sensitive products.",
},
{
icon: <FaRoute size={40} />,
title: "Real-Time Tracking",
description:
"Advanced shipment visibility with live tracking updates, route monitoring and delivery notifications.",
},
{
icon: <FaBuilding size={40} />,
title: "Corporate Logistics",
description:
"End-to-end supply chain solutions tailored for enterprises, manufacturers and multinational organizations.",
},
];

return ( <section className="py-24 bg-white">

```
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-16">

      <span className="text-blue-900 font-semibold uppercase tracking-widest">
        Our Services
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
        Integrated Logistics Solutions
      </h2>

      <p className="max-w-3xl mx-auto text-gray-600 text-lg">
        From international freight transportation to
        warehousing and last-mile delivery, SureWay
        Express delivers reliable logistics services
        designed for businesses and individuals
        worldwide.
      </p>

    </div>

    {/* Services Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {services.map((service) => (
        <div
          key={service.title}
          className="group bg-gray-50 hover:bg-blue-950 p-8 rounded-2xl transition-all duration-300 shadow-sm hover:shadow-2xl"
        >

          <div className="text-blue-900 group-hover:text-white mb-6 transition">
            {service.icon}
          </div>

          <h3 className="text-2xl font-bold text-gray-900 group-hover:text-white mb-4 transition">
            {service.title}
          </h3>

          <p className="text-gray-600 group-hover:text-gray-200 leading-relaxed transition">
            {service.description}
          </p>

        </div>
      ))}

    </div>

  </div>

</section>

);
}

export default Services;