function Stats() {
const stats = [
{
value: "2,500+",
label: "Logistics Professionals",
},
{
value: "800+",
label: "Delivery Vehicles",
},
{
value: "150+",
label: "Global Partners",
},
{
value: "12",
label: "Regional Logistics Hubs",
},
{
value: "500K+",
label: "Warehouse Capacity (m²)",
},
{
value: "35",
label: "International Air Routes",
},
{
value: "50K+",
label: "Corporate Customers",
},
{
value: "2015",
label: "Founded in Switzerland",
},
];

return ( <section className="py-24 bg-blue-950">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <span className="text-blue-300 uppercase tracking-widest font-semibold">
        Global Network
      </span>

      <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
        Logistics Infrastructure At Scale
      </h2>

      <p className="max-w-3xl mx-auto text-gray-300 text-lg">
        SureWay Express operates through an extensive
        transportation and logistics network supporting
        international trade, e-commerce fulfillment,
        healthcare logistics and enterprise supply chains.
      </p>

    </div>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition"
        >

          <h3 className="text-4xl font-bold text-white mb-3">
            {stat.value}
          </h3>

          <p className="text-gray-300">
            {stat.label}
          </p>

        </div>
      ))}

    </div>

  </div>

</section>

);
}

export default Stats;