function ShipmentDocuments({
documents = [],
}) {
return ( <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">

  <div className="flex justify-between items-center mb-8">

    <div>
      <h2 className="text-2xl font-bold text-gray-900">
        Shipment Documents
      </h2>

      <p className="text-gray-500">
        Shipping paperwork and supporting documents
      </p>
    </div>

    <div className="bg-blue-50 text-blue-900 px-4 py-2 rounded-lg font-semibold">
      {documents.length} Files
    </div>

  </div>

  {documents.length === 0 ? (
    <div className="bg-gray-50 rounded-xl p-10 text-center">

      <div className="text-5xl mb-4">
        📄
      </div>

      <h3 className="text-lg font-semibold text-gray-700">
        No Documents Available
      </h3>

      <p className="text-gray-500 mt-2">
        Shipment documents have not been uploaded yet.
      </p>

    </div>
  ) : (

    <div className="grid md:grid-cols-2 gap-4">

      {documents.map(
        (doc, index) => (
          <a
            key={index}
            href={doc.url}
            target="_blank"
            rel="noreferrer"
            className="border border-gray-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-md transition group"
          >

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-4">

                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                  📄
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-blue-900">
                    {doc.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    Shipment Document
                  </p>
                </div>

              </div>

              <div className="text-blue-900 font-semibold">
                View →
              </div>

            </div>

          </a>
        )
      )}

    </div>

  )}

</div>

);
}

export default ShipmentDocuments;