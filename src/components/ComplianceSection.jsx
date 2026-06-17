function ComplianceSection() {
const certifications = [
{
title: "ISO 9001",
description:
"Quality management systems ensuring operational excellence."
},
{
title: "GDP Compliance",
description:
"Good Distribution Practice standards for healthcare logistics."
},
{
title: "Customs Compliance",
description:
"International customs and trade regulations expertise."
},
{
title: "Cargo Security",
description:
"Secure shipment handling and transportation procedures."
}
];

return ( <section className="py-24 bg-gray-100">

  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-16">

      <span className="uppercase tracking-widest text-blue-900 font-semibold">
        Compliance & Security
      </span>

      <h2 className="text-5xl font-bold text-gray-900 mt-4 mb-6">
        Built On International Standards
      </h2>

      <p className="max-w-3xl mx-auto text-gray-600 text-lg">
        Our operations follow recognized logistics,
        transportation and quality management standards
        designed to ensure reliability and security.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      {certifications.map((item) => (
        <div
          key={item.title}
          className="bg-white p-8 rounded-2xl shadow-md text-center"
        >

          <div className="text-5xl mb-4">
            🛡️
          </div>

          <h3 className="text-xl font-bold text-blue-900 mb-3">
            {item.title}
          </h3>

          <p className="text-gray-600">
            {item.description}
          </p>

        </div>
      ))}

    </div>

  </div>

</section>

);
}

export default ComplianceSection;