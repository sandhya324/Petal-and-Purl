
import { useParams } from "react-router-dom";

function OrderTracking() {
  const { orderId } = useParams();

  return (
    <div className="min-h-[65vh]  px-4 py-16">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-[#F5E3E6] p-8 text-center">

        <p className="text-[#C9828F] uppercase tracking-widest text-sm mb-3">
          Made with love
        </p>

        <h1 className="text-4xl font-semibold text-[#4A3835]">
          Track Your Order
        </h1>

        <p className="text-[#9F5B69] mt-4">
          Your order tracking details will appear here.
        </p>

        <div className="mt-8 bg-[#FFF8F4] rounded-xl p-5">
          <p className="text-sm text-[#9F5B69]">
            Your Order ID
          </p>

          <p className="text-[#4A3835] font-semibold mt-2 break-all">
            {orderId}
          </p>
        </div>

      </div>
    </div>
  );
}

export default OrderTracking;
