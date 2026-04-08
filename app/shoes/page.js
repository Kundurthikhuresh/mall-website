export default function Shoes() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Shoes Collection 👟</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-4 shadow rounded">
          <h3 className="font-semibold">Running Shoes</h3>
          <p>₹1999</p>
        </div>

        <div className="bg-white p-4 shadow rounded">
          <h3 className="font-semibold">Casual Shoes</h3>
          <p>₹1499</p>
        </div>
      </div>
    </div>
  );
}