function IndustrySolutions() {
const industries = [
{
title: "Healthcare Logistics",
image:
"https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
description:
"Secure transportation of medical devices, pharmaceuticals and healthcare supplies."
},
{
title: "E-Commerce & Retail",
image:
"https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=800&q=80",
description:
"Fast fulfillment, inventory management and last-mile delivery solutions."
},
{
title: "Industrial Logistics",
image:
"https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=800&q=80",
description:
"Reliable transportation of manufacturing equipment and industrial goods."
},
{
title: "Technology & Electronics",
image:
"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
description:
"Specialized handling of high-value electronic products and components."
},
{
title: "Automotive Supply Chain",
image:
"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
description:
"Efficient movement of automotive parts, vehicles and production materials."
},
{
title: "Energy & Infrastructure",
image:
"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80",
description:
"Project logistics support for infrastructure and energy sector operations."
}
];

return ( <section className="py-24 bg-white">

```
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <span className="text-blue-900 font-semibold uppercase tracking-widest">
        Industry Solutions
      </span>

      <h2 className="text-5xl font-bold mt-4 mb-6 text-gray-900">
        Logistics Expertise Across Industries
      </h2>

      <p className="max-w-3xl mx-auto text-gray-600 text-lg">
        SureWay Express provides specialized logistics
        solutions designed for the unique requirements
        of industries worldwide.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {industries.map((industry) => (
        <div
          key={industry.title}
          className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
        >

          <img
            src={industry.image}
            alt={industry.title}
            className="h-56 w-full object-cover"
          />

          <div className="p-6">

            <h3 className="text-xl font-bold text-blue-900 mb-3">
              {industry.title}
            </h3>

            <p className="text-gray-600">
              {industry.description}
            </p>

          </div>

        </div>
      ))}

    </div>

  </div>

</section>

);
}

export default IndustrySolutions;