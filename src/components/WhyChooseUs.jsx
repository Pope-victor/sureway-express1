function WhyChooseUs() {
const features = [
{
icon: "🌍",
title: "Global Coverage",
description:
"Extensive transportation and logistics services across more than 120 countries."
},
{
icon: "📍",
title: "Real-Time Visibility",
description:
"Monitor shipments at every stage with live tracking and status updates."
},
{
icon: "🏢",
title: "Warehousing Solutions",
description:
"Secure storage, inventory management and distribution facilities worldwide."
},
{
icon: "🛃",
title: "Customs Expertise",
description:
"Efficient customs clearance processes that reduce delays and improve delivery speed."
},
{
icon: "🤝",
title: "Dedicated Support",
description:
"Experienced logistics specialists available to assist customers and businesses."
},
{
icon: "🔒",
title: "Secure Logistics",
description:
"Advanced handling procedures and monitoring systems for valuable shipments."
}
];

return ( <section className="py-24 bg-gray-50">

```
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <span className="uppercase tracking-widest text-blue-900 font-semibold">
        Why Choose Us
      </span>

      <h2 className="text-5xl font-bold text-gray-900 mt-4 mb-6">
        Logistics Built Around Reliability
      </h2>

      <p className="max-w-3xl mx-auto text-gray-600 text-lg">
        Businesses and individuals trust SureWay Express
        because we combine global reach, operational excellence
        and modern logistics technology.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {features.map((feature) => (
        <div
          key={feature.title}
          className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
        >

          <div className="text-5xl mb-5">
            {feature.icon}
          </div>

          <h3 className="text-xl font-bold text-blue-900 mb-3">
            {feature.title}
          </h3>

          <p className="text-gray-600 leading-relaxed">
            {feature.description}
          </p>

        </div>
      ))}

    </div>

  </div>

</section>

);
}

export default WhyChooseUs;