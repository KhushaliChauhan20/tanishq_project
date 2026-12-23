import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    UserRound,
    Package,
    Heart,
    ShoppingBag,
    MapPin,
    Settings,
    LogOut,
    Pencil,
    ChevronRight,
    Mail,
    Phone,
    CalendarDays,
    MapPinHouse
} from "lucide-react";

const Profile = () => {
    const navigate = useNavigate();

    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem("user") || "{}")
    );

    const [username, setUsername] = useState(user.username || "");
    const [isEditing, setIsEditing] = useState(false);
    const [activeTab, setActiveTab] = useState("profile");

    const name = username || "Your Name";
    const email = user.email || "yourmail@example.com";
    const phone = user.phone || "Add your mobile number";

    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("user");

        navigate("/");
        window.location.reload();
    };

    const menuItems = [
        { id: "profile", label: "My Profile", icon: UserRound },
        { id: "orders", label: "My Orders", icon: Package },
        { id: "wishlist", label: "My Wishlist", icon: Heart },
        { id: "cart", label: "My Cart", icon: ShoppingBag },
        // { id: "address", label: "Saved Addresses", icon: MapPin },
        // { id: "settings", label: "Account Settings", icon: Settings },
    ];

    const updateUsername = async () => {
        if (!username.trim()) {
            alert("Username cannot be empty");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/users/update-username/${user.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: username.trim()
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("user", JSON.stringify(data.user));

                setUser(data.user);
                setUsername(data.user.username);
                setIsEditing(false);

                alert("Username updated successfully!");
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.error(error);
            alert("Unable to update username");
        }
    };

    return (
        <>
            <section className="font-['IBM_Plex_Sans']">
                <div className="min-h-screen bg-[#faf8f6] pt-10 pb-16 px-4 md:px-8">

                    {/* Page Heading */}
                    <div className="max-w-7xl mx-auto mb-8">
                        <p className="text-sm text-gray-500 mb-2">
                            Home / My Account
                        </p>

                        <h1 className="text-3xl md:text-4xl font-['Fraunces'] text-[#300708]">
                            My Account
                        </h1>

                        <p className="text-gray-500 text-sm mt-2">
                            Manage your personal information and orders.
                        </p>
                    </div>

                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-7">

                        {/* LEFT SIDEBAR */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-fit overflow-hidden">

                            {/* User Details */}
                            <div className="bg-[#300708] p-6 text-white">
                                <div className="w-16 h-16 rounded-full bg-white text-[#300708] flex items-center justify-center text-2xl font-semibold mb-4">
                                    {name.charAt(0).toUpperCase()}
                                </div>

                                <h2 className="text-lg font-semibold">
                                    {name}
                                </h2>

                                <p className="text-xs text-white/70 mt-1">
                                    Welcome to your account
                                </p>
                            </div>

                            {/* Sidebar Menu */}
                            <div className="p-3">
                                {menuItems.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <button
                                            key={item.id}
                                            onClick={() => {
                                                if (["orders", "wishlist", "cart"].includes(item.id)) {
                                                    navigate(`/${item.id}`);
                                                } else {
                                                    setActiveTab(item.id);
                                                }
                                            }}
                                            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg mb-1 text-sm transition ${activeTab === item.id
                                                ? "bg-[#300708] text-white"
                                                : "text-gray-600 hover:bg-[#f8f1f0] hover:text-[#300708]"
                                                }`}
                                        >
                                            <span className="flex items-center gap-3">
                                                <Icon size={18} />
                                                {item.label}
                                            </span>

                                            <ChevronRight size={16} />
                                        </button>
                                    );
                                })}

                                <div className="border-t border-gray-100 my-3" />

                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </div>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="space-y-6">

                            {activeTab === "profile" && (
                                <>
                                    {/* Profile Header */}
                                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 md:p-8">

                                        <div className="flex justify-between items-center mb-7">
                                            <div>
                                                <h2 className="text-xl md:text-2xl font-['Fraunces'] text-[#300708]">
                                                    Personal Information
                                                </h2>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    Your personal account details
                                                </p>
                                            </div>

                                            {/* <button
                                                onClick={() => setActiveTab("settings")}
                                                className="flex items-center gap-2 border border-[#300708] text-[#300708] px-4 py-2 rounded-lg text-sm hover:bg-[#300708] hover:text-white transition"
                                            >
                                                <Pencil size={15} />
                                                Edit
                                            </button> */}
                                        </div>

                                        {/* User Avatar */}
                                        <div className="flex items-center gap-4 border-b border-gray-100 pb-7">
                                            <div className="w-20 h-20 rounded-full bg-[#f4e9e7] text-[#300708] flex items-center justify-center text-3xl font-semibold">
                                                {name.charAt(0).toUpperCase()}
                                            </div>

                                            <div>
                                                <h3 className="text-xl font-semibold text-gray-800">
                                                    {name}
                                                </h3>


                                            </div>
                                        </div>

                                        {/* Personal Details */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 pt-7">

                                            <div className="">
                                                <label className="text-xs text-gray-400 mb-2 ">
                                                    FULL NAME
                                                </label>

                                                <div className="flex gap-3 mt-2 items-center">
                                                    <UserRound color="maroon" size={20} />
                                                    <input
                                                        type="text"
                                                        value={username}
                                                        disabled={!isEditing}
                                                        onChange={(e) => setUsername(e.target.value)}
                                                        className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
                                                    />

                                                    <button
                                                        onClick={() => {
                                                            if (isEditing) {
                                                                updateUsername();
                                                            } else {
                                                                setIsEditing(true);
                                                            }
                                                        }}
                                                        className="bg-[#800d19] text-white px-5 py-2 rounded-lg"
                                                    >
                                                        {isEditing ? "Save" : "Edit"}
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="">
                                                <label className="text-xs text-gray-400 mb-2 ">
                                                    EMAIL ADDRESS
                                                </label>

                                                <div className="flex gap-3 mt-2 items-center">
                                                    <Mail size={18} className="text-[#800d19]" />
                                                    <input
                                                        type="text"
                                                        value="youremail@gmail.com"
                                                        disabled={!isEditing}
                                                        onChange={(e) => setUsername(e.target.value)}
                                                        className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
                                                    />

                                                    <button
                                                        // onClick={() => {
                                                        //     if (isEditing) {
                                                        //         updateUsername();
                                                        //     } else {
                                                        //         setIsEditing(true);
                                                        //     }
                                                        // }}
                                                        className="bg-[#800d19] text-white px-5 py-2 rounded-lg"
                                                    >
                                                        {isEditing ? "Save" : "Edit"}
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="">
                                                <label className="text-xs text-gray-400 mb-2 ">
                                                    Address
                                                </label>

                                                <div className="flex gap-3 mt-2 items-center">
                                                    <MapPinHouse size={18} className="text-[#800d19]" />
                                                    <textarea
                                                        type="text"
                                                        value="Rajkot ,Gujarat "
                                                        disabled={!isEditing}
                                                        onChange={(e) => setUsername(e.target.value)}
                                                        className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
                                                    />

                                                    <button
                                                        // onClick={() => {
                                                        //     if (isEditing) {
                                                        //         updateUsername();
                                                        //     } else {
                                                        //         setIsEditing(true);
                                                        //     }
                                                        // }}
                                                        className="bg-[#800d19] text-white px-5 py-2 rounded-lg"
                                                    >
                                                        {isEditing ? "Save" : "Edit"}
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="">
                                                <label className="text-xs text-gray-400 mb-2 ">
                                                    MOBILE NUMBER
                                                </label>

                                                <div className="flex gap-3 mt-2 items-center">
                                                    <Mail size={18} className="text-[#800d19]" />
                                                    <input
                                                        type="text"
                                                        value="112376894"
                                                        disabled={!isEditing}
                                                        onChange={(e) => setUsername(e.target.value)}
                                                        className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
                                                    />

                                                    <button
                                                        // onClick={() => {
                                                        //     if (isEditing) {
                                                        //         updateUsername();
                                                        //     } else {
                                                        //         setIsEditing(true);
                                                        //     }
                                                        // }}
                                                        className="bg-[#800d19] text-white px-5 py-2 rounded-lg"
                                                    >
                                                        {isEditing ? "Save" : "Edit"}
                                                    </button>
                                                </div>
                                            </div>


                                        </div>
                                    </div>

                                    {/* Quick Links */}
                                    {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                        <Link
                                            to="/orders"
                                            className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="bg-[#f8eeee] p-3 rounded-full text-[#800d19]">
                                                    <Package size={23} />
                                                </div>

                                                <div>
                                                    <h3 className="font-semibold text-gray-800">
                                                        My Orders
                                                    </h3>

                                                    <p className="text-xs text-gray-500 mt-1">
                                                        View your purchases
                                                    </p>
                                                </div>
                                            </div>

                                            <ChevronRight size={20} className="text-gray-400" />
                                        </Link>

                                        <Link
                                            to="/wishlist"
                                            className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="bg-[#f8eeee] p-3 rounded-full text-[#800d19]">
                                                    <Heart size={23} />
                                                </div>

                                                <div>
                                                    <h3 className="font-semibold text-gray-800">
                                                        My Wishlist
                                                    </h3>

                                                    <p className="text-xs text-gray-500 mt-1">
                                                        Your favourite jewellery
                                                    </p>
                                                </div>
                                            </div>

                                            <ChevronRight size={20} className="text-gray-400" />
                                        </Link>
                                    </div> */}
                                </>
                            )}

                            {/* Account Settings */}
                            {/* {activeTab === "settings" && (
                                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 md:p-8">
                                    <h2 className="text-2xl font-['Fraunces'] text-[#300708] mb-2">
                                        Account Settings
                                    </h2>

                                    <p className="text-sm text-gray-500 mb-6">
                                        Manage your account information.
                                    </p>

                                    <div className="space-y-5">
                                        <div className="mt-5">
                                            <label className="text-sm text-gray-500">
                                                Username
                                            </label>

                                            <div className="flex gap-3 mt-2">
                                                <input
                                                    type="text"
                                                    value={username}
                                                    disabled={!isEditing}
                                                    onChange={(e) => setUsername(e.target.value)}
                                                    className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
                                                />

                                                <button
                                                    onClick={() => {
                                                        if (isEditing) {
                                                            updateUsername();
                                                        } else {
                                                            setIsEditing(true);
                                                        }
                                                    }}
                                                    className="bg-[#800d19] text-white px-5 py-2 rounded-lg"
                                                >
                                                    {isEditing ? "Save" : "Edit"}
                                                </button>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-sm text-gray-600 block mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                defaultValue={email}
                                                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#800d19]"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-sm text-gray-600 block mb-2">
                                                Mobile Number
                                            </label>
                                            <input
                                                defaultValue={phone}
                                                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#800d19]"
                                            />
                                        </div>

                                        <p className="text-xs text-gray-400">
                                            These fields are currently for display only. Connect them to your profile update API to save changes.
                                        </p>
                                    </div>
                                </div>
                            )}

                            
                            {["address"].includes(activeTab) && (
                                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
                                    <MapPin size={30} className="text-[#800d19] mb-4" />
                                    <h2 className="text-2xl font-['Fraunces'] text-[#300708]">
                                        Saved Addresses
                                    </h2>
                                    <p className="text-sm text-gray-500 mt-2">
                                        You have not added any addresses yet.
                                    </p>
                                </div>
                            )} */}

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Profile
