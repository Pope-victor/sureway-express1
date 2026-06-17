function NewsInsights() {
const articles = [
{
title: "Expanding Our European Distribution Network",
date: "June 2026",
category: "Company News",
image:
"https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80",
excerpt:
"SureWay Express continues to strengthen its European logistics infrastructure with expanded distribution capabilities."
},
{
title: "Technology Driving Modern Supply Chains",
date: "May 2026",
category: "Industry Insight",
image:
"https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=1200&q=80",
excerpt:
"Real-time tracking, automation and predictive analytics are transforming global logistics operations."
},
{
title: "Sustainable Logistics Initiatives",
date: "April 2026",
category: "Sustainability",
image:
"https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1200&q=80",
excerpt:
"Our commitment to reducing emissions and improving operational efficiency continues across our network."
}
];

return ( <section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <span className="uppercase tracking-widest text-blue-900 font-semibold">
        News & Insights
      </span>

      <h2 className="text-5xl font-bold text-gray-900 mt-4 mb-6">
        Latest Updates From SureWay Express
      </h2>

      <p className="max-w-3xl mx-auto text-gray-600 text-lg">
        Stay informed about company developments,
        logistics trends and supply chain innovations.
      </p>

    </div>

    <div className="grid lg:grid-cols-3 gap-8">

      {articles.map((article) => (
        <div
          key={article.title}
          className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
        >

          <img
            src={article.image}
            alt={article.title}
            className="h-60 w-full object-cover"
          />

          <div className="p-6">

            <span className="text-blue-900 font-semibold text-sm">
              {article.category}
            </span>

            <p className="text-gray-500 text-sm mt-1 mb-3">
              {article.date}
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {article.title}
            </h3>

            <p className="text-gray-600">
              {article.excerpt}
            </p>

          </div>

        </div>
      ))}

    </div>

  </div>

</section>

);
}

export default NewsInsights;