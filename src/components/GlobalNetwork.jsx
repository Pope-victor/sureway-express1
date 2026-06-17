function GlobalNetwork() {
const hubs = [
{
city: "Zurich",
country: "Switzerland",
description: "Global Headquarters"
},
{
city: "Frankfurt",
country: "Germany",
description: "European Distribution Hub"
},
{
city: "Chicago",
country: "United States",
description: "North America Operations"
},
{
city: "Dubai",
country: "United Arab Emirates",
description: "Middle East Gateway"
},
{
city: "Singapore",
country: "Singapore",
description: "Asia-Pacific Logistics Hub"
},
{
city: "Lagos",
country: "Nigeria",
description: "West Africa Regional Hub"
}
];

return ( <section className="py-24 bg-blue-950 text-white">

```
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <span className="uppercase tracking-widest text-blue-300 font-semibold">
        Global Network
      </span>

      <h2 className="text-5xl font-bold mt-4 mb-6">
        Connected Across Continents
      </h2>

      <p className="max-w-3xl mx-auto text-gray-300 text-lg">
        SureWay Express operates through a strategically
        positioned logistics network that enables reliable
        transportation, warehousing and supply chain
        services worldwide.
      </p>

    </div>

    <div
      className="rounded-3xl overflow-hidden mb-16 h-[400px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80')"
      }}
    >
      <div className="w-full h-full bg-black/40 flex items-center justify-center">

        <div className="text-center">

          <h3 className="text-6xl font-bold">
            120+
          </h3>

          <p className="text-xl text-gray-200 mt-4">
            Countries Served Through Our Global Network
          </p>

        </div>

      </div>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {hubs.map((hub) => (
        <div
          key={hub.city}
          className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6"
        >

          <h3 className="text-2xl font-bold mb-2">
            {hub.city}
          </h3>

          <p className="text-blue-300 mb-3">
            {hub.country}
          </p>

          <p className="text-gray-300">
            {hub.description}
          </p>

        </div>
      ))}

    </div>

  </div>

</section>

);
}

export default GlobalNetwork;