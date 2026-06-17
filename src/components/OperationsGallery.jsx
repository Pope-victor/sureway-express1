function OperationsGallery() {
const operations = [
{
title: "Warehouse Operations",
image:
"https://images.unsplash.com/photo-1553413077-190dd305871c",
text:
"Advanced sorting facilities processing thousands of shipments daily.",
},
{
title: "Global Air Freight",
image:
"https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
text:
"Fast international transportation connecting major trade hubs.",
},
{
title: "Delivery Network",
image:
"https://images.unsplash.com/photo-1601584115197-04ecc0da31d7",
text:
"Reliable last-mile delivery supported by trained professionals.",
},
{
title: "Logistics Control Center",
image:
"https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
text:
"Real-time monitoring and shipment visibility worldwide.",
},
];

return ( <section className="py-20 bg-white"> <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-14">
      <span className="text-blue-900 font-semibold uppercase tracking-widest">
        Inside SureWay
      </span>

      <h2 className="text-4xl font-bold mt-3 mb-4">
        Global Operations Network
      </h2>

      <p className="text-gray-600 max-w-3xl mx-auto">
        Every shipment is supported by a network of
        logistics professionals, warehouses, transport
        assets, and technology infrastructure operating
        around the clock.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      {operations.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
        >
          <img
            src={item.image}
            alt={item.title}
            className="h-56 w-full object-cover"
          />

          <div className="p-5">
            <h3 className="font-bold text-xl mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600">
              {item.text}
            </p>
          </div>
        </div>
      ))}

    </div>

  </div>
</section>

);
}

export default OperationsGallery;