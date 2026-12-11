import { useEffect, useState } from "react";
import { getMyOrders } from "../../api";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Navigate to the tracking page for the selected order
  const handleTrackOrder = (orderId) => {
    navigate(`/order-tracking/${orderId}`);
  };

  useEffect(() => {
    async function loadOrders() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login to view your orders");
        }

        const data = await getMyOrders(token);
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F8F5F0]">
        <p className="text-[#9F5B69] text-lg animate-pulse">
          Loading your lovely orders...
        </p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F8F5F0] px-4">
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center max-w-md w-full">
          <h2 className="text-2xl font-semibold text-[#4A3835] mb-3">
            Oops!
          </h2>
          <p className="text-[#9F5B69]">{error}</p>
        </div>
      </div>
    );
  }

  // Empty Orders State
  if (orders.length === 0) {
    return (
      <div className="min-h-[65vh] bg-[#F8F5F0] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl shadow-sm border border-[#F5E3E6] max-w-lg w-full p-10 text-center">
          <div className="text-5xl mb-5">🧶</div>

          <h2 className="text-3xl font-semibold text-[#4A3835] mb-3">
            My Orders
          </h2>

          <p className="text-[#9F5B69] leading-7">
            You haven't placed any orders yet.
            Your next little handmade treasure is waiting!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-10 py-12">
      <div className="max-w-5xl mx-auto">

        {/* Page Heading */}
        <div className="text-center mb-12">
          <p className="text-[#C9828F] uppercase tracking-[0.25em] text-sm mb-3">
            Made with love
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold text-[#4A3835] font-[Allura]">
            My Orders
          </h1>

          <p className="text-[#9F5B69] mt-3">
            Keep track of all your lovely purchases.
          </p>

          <div className="w-20 h-1 bg-[#C9828F] rounded-full mx-auto mt-5"></div>
        </div>

        {/* Orders List */}
        <div className="space-y-8">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl shadow-sm border border-[#F5E3E6] overflow-hidden hover:shadow-md transition-shadow duration-300"
            >

              {/* Order Header */}
              <div className="bg-[#F5E3E6]/60 px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-sm text-[#9F5B69] mb-1">
                    Order ID
                  </p>

                  <h3 className="text-sm sm:text-base font-semibold text-[#4A3835] break-all">
                    #{order._id}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-[#4A3835]">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>

                  <span className="bg-[#C9828F]/20 text-[#9F5B69] px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide">
                    {order.orderStatus}
                  </span>
                </div>
              </div>

              {/* Order Products */}
              <div className="px-5 sm:px-8 py-6">
                <h4 className="text-lg font-semibold text-[#4A3835] mb-5">
                  Your Items
                </h4>

                <div className="space-y-5">
                  {order.items.map((item, index) => (
                    <div
                      key={item._id || index}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#F5E3E6] pb-5 last:border-0 last:pb-0"
                    >

                      {/* Product Image and Details */}
                      <div className="flex items-center gap-4">
                        <img
                          src={assets[item.product?.image]}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-xl border border-[#F5E3E6] bg-[#FFF8F4] shrink-0"
                        />

                        <div>
                          <h5 className="text-[#4A3835] font-medium text-base">
                            {item.name}
                          </h5>

                          <p className="text-sm text-[#9F5B69] mt-2">
                            Price: ₹{item.price}
                          </p>

                          <p className="text-sm text-[#9F5B69]">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                      </div>

                      {/* Product Subtotal */}
                      <p className="text-[#4A3835] font-semibold sm:text-right">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Footer */}
              <div className="bg-[#FFF8F4] border-t border-[#F5E3E6] px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                {/* Order Total */}
                <div>
                  <p className="text-sm text-[#9F5B69]">
                    Order Total
                  </p>

                  <p className="text-2xl font-bold text-[#4A3835] mt-1">
                    ₹{order.totalAmount}
                  </p>
                </div>

                {/* Track Order Button */}
                <button
                  onClick={() => handleTrackOrder(order._id)}
                  className="bg-[#C9828F] hover:bg-[#B84F70] text-white px-7 py-3 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm"
                >
                  Track Order →
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyOrders;