import Image from 'next/image';

export default function Clothes() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-center">Clothes Collection 👕</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-3 shadow-lg rounded-xl hover:shadow-2xl transition max-w-xs">
          <Image
            src="/images/clothes/shirt1.webp"
            alt="shirt"
            width={160}
            height={160}
            className="object-contain mb-3 mx-auto"
          />
          <h3 className="font-semibold text-base text-green-600">shirt</h3>
          <p className="text-gray-600 text-sm">₹799</p>
          <div className="mt-3 flex gap-2">
            <button className="flex-1 bg-blue-600 text-white px-3 py-1 text-xs rounded-lg hover:bg-blue-700">
              Buy Now
            </button>
            <button className="flex-1 border border-blue-600 text-blue-600 px-3 py-1 text-xs rounded-lg hover:bg-blue-50">
              Add to Cart
            </button>
          </div>
        </div>

        
        <div className="bg-white p-3 shadow-lg rounded-xl hover:shadow-2xl transition max-w-xs">
          <Image
            src="/images/clothes/shirt2.webp"
            alt="shirt"
            width={160}
            height={160}
            className="object-contain mb-3 mx-auto"
          />
          <h3 className="font-semibold text-base text-green-600">shirt</h3>
          <p className="text-gray-600 text-sm">₹899</p>
          <div className="mt-3 flex gap-2">
            <button className="flex-1 bg-blue-600 text-white px-3 py-1 text-xs rounded-lg hover:bg-blue-700">
              Buy Now
            </button>
            <button className="flex-1 border border-blue-600 text-blue-600 px-3 py-1 text-xs rounded-lg hover:bg-blue-50">
              Add to Cart
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}