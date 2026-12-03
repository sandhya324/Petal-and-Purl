
import { useEffect, useState } from "react";
import { getProfile } from "../../api";

function Profile() {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function loadProfile() {
            try {
                const data = await getProfile();
                setUser(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadProfile();

    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-[#9F5B69] text-lg font-medium animate-pulse">
                    Loading profile...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <p className="bg-white text-red-600 px-6 py-4 rounded-xl shadow-sm">
                    Error: {error}
                </p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-[#746966] text-lg">
                    Please login to view your profile.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen px-4 py-12 sm:px-6">

            <div className="max-w-3xl mx-auto">

                {/* Page Heading */}
                <div className="text-center mb-10">
                    <p className="text-sm uppercase tracking-[0.25em] text-[#B84F70] font-medium mb-3">
                        Welcome Back
                    </p>

                    <h1 className="text-3xl sm:text-4xl font-semibold text-[#4A3835]">
                        My Profile
                    </h1>

                    <p className="text-[#746966] mt-3">
                        Your personal account details
                    </p>
                </div>

                {/* Profile Card */}
                <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-[#F3DFE1]">

                    {/* Card Header */}
                    <div className="bg-gradient-to-r from-[#F5E5EC] to-[#FFF0E8] px-6 py-10 text-center">

                        <div className="w-24 h-24 mx-auto rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center">
                            <span className="text-4xl font-semibold text-[#B84F70]">
                                {user.name?.charAt(0).toUpperCase()}
                            </span>
                        </div>

                        <h2 className="text-2xl font-semibold text-[#4A3835] mt-4">
                            {user.name}
                        </h2>

                        <p className="text-[#746966] text-sm mt-1">
                            {user.email}
                        </p>

                    </div>

                    {/* Profile Details */}
                    <div className="p-6 sm:p-8 space-y-6">

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                            {/* Name */}
                            <div>
                                <p className="text-sm text-[#9F5B69] font-medium mb-2">
                                    Full Name
                                </p>
                                <p className="text-[#4A3835] font-medium">
                                    {user.name}
                                </p>
                            </div>

                            {/* Email */}
                            <div>
                                <p className="text-sm text-[#9F5B69] font-medium mb-2">
                                    Email Address
                                </p>
                                <p className="text-[#4A3835] font-medium break-all">
                                    {user.email}
                                </p>
                            </div>

                            {/* Phone */}
                            <div>
                                <p className="text-sm text-[#9F5B69] font-medium mb-2">
                                    Phone Number
                                </p>
                                <p className="text-[#4A3835] font-medium">
                                    {user.phone || "Not added"}
                                </p>
                            </div>

                            {/* Role */}
                            <div>
                                <p className="text-sm text-[#9F5B69] font-medium mb-2">
                                    Account Type
                                </p>
                                <span className="inline-block bg-[#F9E8EE] text-[#9F5B69] px-4 py-1 rounded-full text-sm font-medium capitalize">
                                    {user.role}
                                </span>
                            </div>

                        </div>

                        {/* Divider */}
                        <div className="border-t border-[#F3DFE1]"></div>

                        {/* Member Since */}
                        <div>
                            <p className="text-sm text-[#9F5B69] font-medium mb-2">
                                Member Since
                            </p>

                            <p className="text-[#4A3835] font-medium">
                                {user.createdAt
                                    ? new Date(user.createdAt).toLocaleDateString()
                                    : "Not available"}
                            </p>
                        </div>

                    </div>

                </div>

                <p className="text-center text-sm text-[#9F5B69] mt-8 italic">
                    Little things, lovingly looped. ♡
                </p>

            </div>

        </div>
    );
}

export default Profile;
