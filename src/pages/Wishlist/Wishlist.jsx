
import { useNavigate } from "react-router-dom";
import { Heart, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";

import { useWishlist } from "../../Context/WishlistContext";
import { assets } from '../../assets/assets'

function Wishlist() {
  const navigate = useNavigate();

  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <div className="min-h-screen px-5 py-12 md:px-10">

      <div className="max-w-6xl mx-auto">

        {/* Back to Dashboard */}
        <button
          onClick={() => navigate("/user-dashboard")}
          className="flex items-center gap-2 text-[#9F5B69] hover:text-[#854956] transition mb-8"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        {/* Wishlist Heading */}
        <div className="mb-10">
          <p className="text-[#C9828F] text-sm tracking-widest uppercase mb-2">
            Your favourites
          </p>

          <h1 className="text-3xl md:text-4xl font-semibold text-[#4A3835] flex items-center gap-3">
            My Wishlist
            <Heart size={30} className="text-[#B84F70]" />
          </h1>

          <p className="text-[#746966] mt-3">
            All your favourite handmade creations in one place.
          </p>

          <p className="text-[#9F5B69] font-medium mt-2">
            {wishlistItems.length} {wishlistItems.length === 1 ? "product" : "products"} saved
          </p>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (

          <div className="bg-white  rounded-3xl py-16 px-6 text-center shadow-sm">

            <div className="w-20 h-20 rounded-full bg-[#F5E3E6] flex items-center justify-center mx-auto mb-6">
              <Heart size={38} className="text-[#B84F70]" />
            </div>

            <h2 className="text-xl md:text-2xl font-semibold text-[#4A3835] mb-3">
              Your wishlist is empty!
            </h2>

            <p className="text-[#746966] max-w-md mx-auto mb-7">
              You haven't saved any favourites yet. Explore our
              handmade creations and add something you love.
            </p>

            <button
              onClick={() => navigate("/collections")}
              className="inline-flex items-center gap-2 bg-[#9F5B69] text-white px-7 py-3 rounded-full hover:bg-[#854956] transition"
            >
              <ShoppingBag size={18} />
              Explore Collections
            </button>

          </div>

        ) : (

          /* Wishlist Products */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {wishlistItems.map((product) => (

              <div
                key={product._id}
                className="bg-white rounded-2xl border border-[#F1E1DB] p-4 shadow-sm hover:shadow-lg transition duration-300"
              >

                {/* Product Image */}
                {product.image && (
                  <div className="overflow-hidden rounded-xl mb-4">
                    <img
  src={assets[product.image]}
  alt={product.name}
  className="w-full h-64 object-cover rounded-xl"
/>
                  </div>
                )}

                {/* Product Details */}
                <div className="flex justify-between items-start gap-3">

                  <div>
                    <h3 className="text-lg font-semibold text-[#4A3835]">
                      {product.name}
                    </h3>

                    <p className="text-[#9F5B69] font-semibold mt-2">
                      ₹{product.price}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromWishlist(product._id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    title="Remove from wishlist"
                    className="p-2 rounded-full text-[#B84F70] hover:bg-[#F5E3E6] transition"
                  >
                    <Trash2 size={19} />
                  </button>

                </div>

                {/* View Product */}
                <button
                  onClick={() => navigate(`/product/${product._id}`)}
                  className="w-full mt-5 py-3 rounded-full border border-[#CFA3AA] text-[#9F5B69] font-medium hover:bg-[#F5E3E6] transition"
                >
                  View Product
                </button>

              </div>

            ))}

          </div>

        )}

        {/* Bottom Message */}
        <div className="text-center mt-14">
          <p className="text-[#B0886A] font-[Allura] text-3xl">
            Little things, lovingly looped.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Wishlist;
