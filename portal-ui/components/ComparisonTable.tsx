export default function ComparisonTable({
  history,
}: {
  history: any[];
}) {
  if (history.length < 2) return null;

  const properties = history.slice(-5);

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">
        Property Comparison
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">
                Property
              </th>

              <th className="border p-2">
                Sq Ft
              </th>

              <th className="border p-2">
                Beds
              </th>

              <th className="border p-2">
                Baths
              </th>

              <th className="border p-2">
                Year
              </th>

              <th className="border p-2">
                Lot Size
              </th>

              <th className="border p-2">
                Distance
              </th>

              <th className="border p-2">
                Rating
              </th>

              <th className="border p-2">
                Predicted Price
              </th>
            </tr>
          </thead>

          <tbody>
            {properties.map(
              (
                property,
                index
              ) => (
                <tr key={property.id}>
                  <td className="border p-2 font-medium">
                    Property {index + 1}
                  </td>

                  <td className="border p-2">
                    {property.square_footage}
                  </td>

                  <td className="border p-2">
                    {property.bedrooms}
                  </td>

                  <td className="border p-2">
                    {property.bathrooms}
                  </td>

                  <td className="border p-2">
                    {property.year_built}
                  </td>

                  <td className="border p-2">
                    {property.lot_size}
                  </td>

                  <td className="border p-2">
                    {property.distance_to_city_center}
                  </td>

                  <td className="border p-2">
                    {property.school_rating}
                  </td>

                  <td className="border p-2 font-bold">
                    $
                    {property.price.toLocaleString()}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}