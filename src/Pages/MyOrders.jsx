import React, { useEffect, useState } from "react";
import { Package, MapPin, Trash, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem("userId");

    const handleCancelOrder = async (orderId) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        try {
            const response = await fetch(
                `http://localhost:5000/api/orders/${userId}/${orderId}/cancel`,
                {
                    method: "PATCH"
                }
            );

            const data = await response.json();

            if (response.ok) {
                setOrders((prevOrders) =>
                    prevOrders.map((order) =>
                        order._id === orderId
                            ? { ...order, orderStatus: "Cancelled" }
                            : order
                    )
                );

                toast.success("Order cancelled successfully!");
            } else {
                toast.error(data.message || "Unable to cancel order");
            }

        } catch (error) {
            console.log("Cancel order error:", error);
            toast.error("Something went wrong!");
        }
    };

    useEffect(() => {
        const fetchOrders = async () => {
            if (!userId) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    `http://localhost:5000/api/orders/${userId}`
                );

                const data = await response.json();

                if (response.ok) {
                    setOrders(data.orders || []);
                } else {
                    console.log(data.message);
                }
            } catch (error) {
                console.log("Orders error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [userId]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading your orders...
            </div>
        );
    }

    const downloadInvoice = (order) => {
        const doc = new jsPDF();

        // Invoice heading
        doc.setFontSize(22);
        doc.setTextColor(48, 7, 8);
        doc.text("TANISHQ", 14, 20);

        doc.setFontSize(16);
        doc.text("INVOICE", 150, 20);

        // Order details
        doc.setFontSize(10);
        doc.setTextColor(80, 80, 80);

        doc.text(`Invoice No: ${order._id}`, 14, 35);
        doc.text(`Order Date: ${new Date(order.createdAt).toLocaleDateString("en-IN")}`, 14, 42);
        doc.text(`Order Status: ${order.orderStatus}`, 14, 49);

        // Customer details
        doc.setFontSize(12);
        doc.setTextColor(48, 7, 8);
        doc.text("Customer Details", 14, 62);

        doc.setFontSize(10);
        doc.setTextColor(80, 80, 80);

        doc.text(`Name: ${order.customer?.name || "N/A"}`, 14, 70);
        doc.text(`Phone: ${order.customer?.phone || "N/A"}`, 14, 77);

        // Delivery address
        const address = [
            order.address?.fullAddress,
            order.address?.city,
            order.address?.state,
            order.address?.pincode
        ].filter(Boolean).join(", ");

        doc.text("Delivery Address:", 14, 84);

        const addressLines = doc.splitTextToSize(address || "N/A", 180);
        doc.text(addressLines, 14, 91);

        // Calculate table position based on address length
        const tableStartY = 95 + (addressLines.length * 5);

        // Products table
        const tableRows = order.items.map((item, index) => [
            index + 1,
            item.name,
            item.quantity,
            `Rs. ${Number(item.price).toLocaleString("en-IN")}`,
            `Rs. ${(Number(item.price) * Number(item.quantity)).toLocaleString("en-IN")}`
        ]);

        autoTable(doc, {
            startY: tableStartY,
            head: [[
                "No.",
                "Product",
                "Quantity",
                "Price",
                "Subtotal"
            ]],
            body: tableRows,
            theme: "grid",
            headStyles: {
                fillColor: [48, 7, 8]
            },
            styles: {
                fontSize: 9
            }
        });

        // Payment and total
        const finalY = doc.lastAutoTable.finalY + 12;

        doc.setFontSize(10);
        doc.setTextColor(80, 80, 80);

        doc.text(`Payment Method: ${order.paymentMethod || "N/A"}`, 14, finalY);
        doc.text(`Payment Status: ${order.paymentStatus || "N/A"}`, 14, finalY + 7);

        doc.setFontSize(14);
        doc.setTextColor(128, 13, 25);

        doc.text(
            `Total Amount: Rs. ${Number(order.totalAmount || 0).toLocaleString("en-IN")}`,
            14,
            finalY + 20
        );

        // Footer
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text("Thank you for shopping with TANISHQ!", 14, finalY + 35);

        // Download PDF
        doc.save(`Invoice-${order._id}.pdf`);
    };

    return (
        <>
            <div className="min-h-screen bg-[#faf8f6] pt-28 pb-16 px-5 md:px-12">

                <div className="max-w-6xl mx-auto">

                    <h1 className="text-3xl md:text-4xl font-['Fraunces'] text-[#300708]">
                        My Orders
                    </h1>

                    <p className="text-gray-500 mt-2 mb-8">
                        View and track your jewellery orders.
                    </p>

                    {!userId ? (
                        <div className="bg-white p-10 rounded-xl text-center">
                            <p>Please login to view your orders.</p>
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="bg-white p-12 rounded-xl text-center">
                            <Package
                                size={50}
                                className="mx-auto text-[#800d19] mb-4"
                            />

                            <h2 className="text-xl text-[#300708]">
                                No orders yet
                            </h2>

                            <p className="text-gray-500 mt-2">
                                You haven't placed any orders yet.
                            </p>

                            <Link
                                to="/"
                                className="inline-block mt-6 bg-[#800d19] text-white px-8 py-3 rounded-full"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-6">

                            {orders
                                .filter((order) => order.orderStatus !== "Cancelled")
                                .map((order) => (
                                    <div
                                        key={order._id}
                                        className="bg-white rounded-xl p-5 md:p-7 shadow-sm"
                                    >

                                        {/* Order Header */}
                                        <div className="flex flex-wrap justify-between gap-4 border-b border-gray-300 pb-5">

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    ORDER ID
                                                </p>

                                                <p className="text-sm font-semibold text-[#300708] mt-1">
                                                    #{order._id}
                                                </p>

                                                <p className="text-xs text-gray-500 mt-2">
                                                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                                </p>
                                            </div>

                                            <div className="flex  gap-4 justify-center items-center">
                                                <span className="bg-green-50 text-green-700 px-4 w-fit h-fit py-2 rounded-full text-xs">
                                                    {order.orderStatus}

                                                </span>
                                                {order.orderStatus !== "Cancelled" &&
                                                    order.orderStatus !== "Shipped" &&
                                                    order.orderStatus !== "Delivered" && (

                                                        <button
                                                            onClick={() => handleCancelOrder(order._id)}
                                                        >
                                                            <Trash color="brown" />
                                                        </button>

                                                    )}

                                            </div>
                                        </div>

                                        {/* Products */}
                                        <div className="py-5 space-y-5">

                                            {order.items.map((item, index) => (
                                                <div
                                                    key={item.productId || index}
                                                    className="flex gap-4 items-center"
                                                >
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-20 h-24 object-cover rounded-lg"
                                                    />

                                                    <div className="flex-1">
                                                        <h3 className="text-sm font-medium text-[#300708]">
                                                            {item.name}
                                                        </h3>

                                                        <p className="text-xs text-gray-500 mt-2">
                                                            Quantity: {item.quantity}
                                                        </p>

                                                        <p className="text-sm font-semibold mt-2">
                                                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}

                                        </div>

                                        {/* Delivery Address */}
                                        <div className="border-t border-gray-300 pt-5 flex justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 text-[#800d19]">
                                                    <MapPin size={17} />
                                                    <h3 className="text-sm font-semibold">
                                                        Delivery Address
                                                    </h3>
                                                </div>

                                                <p className="text-sm text-gray-500 mt-2">
                                                    {order.customer?.name}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    {order.address?.fullAddress},
                                                    {" "}{order.address?.city},
                                                    {" "}{order.address?.state}
                                                    {" - "}{order.address?.pincode}
                                                </p>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    Phone: {order.customer?.phone}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    PAYMENT METHOD
                                                </p>

                                                <p className="text-sm font-medium mt-1">
                                                    {order.paymentMethod}
                                                </p>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    Payment: {order.paymentStatus}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Payment and Total */}
                                        <div className="border-t border-gray-500 mt-5 pt-5 flex flex-wrap justify-between gap-4">



                                            <div className="text-right">
                                                <p className="text-xs text-gray-500">
                                                    TOTAL AMOUNT
                                                </p>

                                                <p className="text-xl font-semibold text-[#800d19] mt-1">
                                                    ₹{order.totalAmount?.toLocaleString("en-IN")}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="border-t border-gray-500 mt-5 pt-5 flex justify-end">
                                            <button
                                                onClick={() => downloadInvoice(order)}
                                                className="flex items-center gap-2 bg-[#800d19] hover:bg-[#300708] text-white px-5 py-3 rounded-full transition"
                                            >
                                                <Download size={18} />
                                                Download Invoice
                                            </button>
                                        </div>

                                    </div>
                                ))}

                        </div>
                    )}

                </div>
            </div>

        </>
    )
}

export default MyOrders
