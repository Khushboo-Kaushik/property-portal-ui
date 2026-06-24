export default function MarketAnalysis() {
  return (
    <div>

      <h1 className="text-4xl font-bold">
        Market Analysis
      </h1>

      <div className="grid grid-cols-3 gap-4 mt-8">

        <div className="border p-4">
          Average Price
          <div>$275,000</div>
        </div>

        <div className="border p-4">
          Max Price
          <div>$410,000</div>
        </div>

        <div className="border p-4">
          Min Price
          <div>$160,000</div>
        </div>

      </div>

    </div>
  );
}