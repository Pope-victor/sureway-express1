function Testimonials() {
const testimonials = [
{
name: "Michael Anderson",
company: "Anderson Manufacturing Ltd.",
image:
"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
review:
"SureWay Express has significantly improved our international supply chain operations. Their tracking visibility and delivery reliability are exceptional."
},
{
name: "Sarah Williams",
company: "Global Retail Solutions",
image:
"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
review:
"The warehousing and fulfillment services have helped us scale our e-commerce operations across multiple countries."
},
{
name: "David Chen",
company: "MediCare Logistics Group",
image:
"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
review:
"Professional handling, secure transportation and excellent customer support. A trusted logistics partner."
}
];

return ( <section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <span className="uppercase tracking-widest text-blue-900 font-semibold">
        Client Success Stories
      </span>

      <h2 className="text-5xl font-bold text-gray-900 mt-4 mb-6">
        Trusted By Businesses Worldwide
      </h2>

      <p className="max-w-3xl mx-auto text-gray-600 text-lg">
        Our customers rely on SureWay Express for
        dependable logistics, transparent communication
        and consistent delivery performance.
      </p>

    </div>

    <div className="grid lg:grid-cols-3 gap-8">

      {testimonials.map((item) => (
        <div
          key={item.name}
          className="bg-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition"
        >

          <div className="flex items-center gap-4 mb-6">

            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 rounded-full object-cover"
            />

            <div>
              <h3 className="font-bold text-gray-900">
                {item.name}
              </h3>

              <p className="text-blue-900 text-sm">
                {item.company}
              </p>
            </div>

          </div>

          <div className="text-yellow-500 text-xl mb-4">
            ★★★★★
          </div>

          <p className="text-gray-600 leading-relaxed">
            "{item.review}"
          </p>

        </div>
      ))}

    </div>

  </div>

</section>

);
}

export default Testimonials;