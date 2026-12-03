import { useState } from "react";

const ShippingAddress = ({ onContinue }) => {
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    email: "",
    house: "",
    street: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    addressType: "Home",
  });

  const [error, setError] = useState("");

  //Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    //Validate phone number
    if (!/^[6-9]\d{9}$/.test(address.phone)) {
      setError("Please enter a valid 10-digit phone number starting with 6-9.");
      return;
    }

    //Validate PIN code
    if (!/^\d{6}$/.test(address.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    setError(""); // Clear any previous errors

    //Pass address data to the parent component
    onContinue(address);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-2xl font-semibold mb-2">Shipping Address</h2>

      <p className="text-gray-500 mb-6">
        Where should we deliver your handmade treasures?
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block mb-1">Full Name *</label>

          <input
            type="text"
            name="fullName"
            value={address.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block mb-1">Mobile Number *</label>

          <input
            type="tel"
            name="phone"
            value={address.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            maxLength="10"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1">Email Address *</label>

          <input
            type="email"
            name="email"
            value={address.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* House / Building */}
        <div>
          <label className="block mb-1">House / Flat / Building *</label>

          <input
            type="text"
            name="house"
            value={address.house}
            onChange={handleChange}
            placeholder="House number or building name"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Street */}
        <div>
          <label className="block mb-1">Street / Area *</label>

          <input
            type="text"
            name="street"
            value={address.street}
            onChange={handleChange}
            placeholder="Street or area"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Landmark */}
        <div>
          <label className="block mb-1">Landmark (Optional)</label>

          <input
            type="text"
            name="landmark"
            value={address.landmark}
            onChange={handleChange}
            placeholder="Nearby landmark"
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* City and State */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1">City *</label>

            <input
              type="text"
              name="city"
              value={address.city}
              onChange={handleChange}
              placeholder="City"
              required
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-1">State *</label>

            <input
              type="text"
              name="state"
              value={address.state}
              onChange={handleChange}
              placeholder="State"
              required
              className="w-full border rounded-lg p-3"
            />
          </div>
        </div>

        {/* PIN Code */}
        <div>
          <label className="block mb-1">PIN Code *</label>

          <input
            type="text"
            name="pincode"
            value={address.pincode}
            onChange={handleChange}
            placeholder="6-digit PIN code"
            maxLength="6"
            required
            className="w-full border rounded-lg p-3"
          />
        </div>

        {/* Address Type */}
        <div>
          <label className="block mb-1">Address Type</label>

          <select
            name="addressType"
            value={address.addressType}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="Home">Home</option>
            <option value="Work">Work</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#9F5B69] text-white py-3 rounded-lg hover:bg-[#B84F70] transition"
        >
          Continue to Order Summary
        </button>
      </form>
    </div>
  );
};

export default ShippingAddress;
