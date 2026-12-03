import { useState } from "react";
import ShippingAddress from "./ShippingAddress.jsx";

function Checkout() {

    const [shippingAddress, setShippingAddress] = useState(null);

    const handleAddressContinue = (address) => {
        setShippingAddress(address);

        console.log("Shipping Address:", address);
    };

    return (
        <div className="min-h-screen bg-[#FFF8F4] py-10 px-4">

            {!shippingAddress ? (

                <ShippingAddress
                    onContinue={handleAddressContinue}
                />

            ) : (

                <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl">

                    <h2 className="text-2xl font-semibold mb-4">
                        Confirm Your Delivery Address
                    </h2>

                    <p>{shippingAddress.fullName}</p>
                    <p>{shippingAddress.phone}</p>
                    <p>{shippingAddress.house}, {shippingAddress.street}</p>
                    <p>{shippingAddress.city}, {shippingAddress.state}</p>
                    <p>{shippingAddress.pincode}</p>

                    <button
                        onClick={() => setShippingAddress(null)}
                        className="mt-5 text-[#9F5B69] underline"
                    >
                        Edit Address
                    </button>

                </div>

            )}

        </div>
    );
}

export default Checkout;