import Image from 'next/image';

export default function Mobiles() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Mobile Collection 📱
      </h2>

      <div className="grid md:grid-cols-3 gap-x-6 gap-y-10">

        {/* iPhone 15 */}
        <div className="bg-white p-3 shadow-lg rounded-xl hover:shadow-2xl transition max-w-xs">
          <Image
            src="/images/mobiles/iphone 15.webp"
            alt="iPhone 15"
            width={160}
            height={160}
            className="object-contain mb-3 mx-auto"
          />
          <h3 className="font-semibold text-base text-green-600">iPhone 15</h3>
          <p className="text-gray-600 text-sm">₹79,999</p>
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
            src="/images/mobiles/oppo.webp"
            alt="oppo"
            width={160}
            height={160}
            className="object-contain mb-3 mx-auto"
          />
          <h3 className="font-semibold text-base text-green-600">oppo</h3>
          <p className="text-gray-600 text-sm">₹16,999</p>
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
            src="/images/mobiles/redmi.webp"
            alt="redmi"
            width={160}
            height={160}
            className="object-contain mb-3 mx-auto"
          />
          <h3 className="font-semibold text-base text-green-600">Redmi</h3>
          <p className="text-gray-600 text-sm">₹17,999</p>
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
            src="/images/mobiles/vivo.webp"
            alt="vivo"
            width={160}
            height={160}
            className="object-contain mb-3 mx-auto"
          />
          <h3 className="font-semibold text-base text-green-600">vivo</h3>
          <p className="text-gray-600 text-sm">₹14,999</p>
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
            src="/images/mobiles/samsung galaxy.webp"
            alt="samsung"
            width={160}
            height={160}
            className="object-contain mb-3 mx-auto"
          />
          <h3 className="font-semibold text-base text-green-600">samsung</h3>
          <p className="text-gray-600 text-sm">₹23,999</p>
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
            src="/images/mobiles/poco.webp"
            alt="poco"
            width={160}
            height={160}
            className="object-contain mb-3 mx-auto"
          />
          <h3 className="font-semibold text-base text-green-600">poco</h3>
          <p className="text-gray-600 text-sm">₹11,999</p>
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
