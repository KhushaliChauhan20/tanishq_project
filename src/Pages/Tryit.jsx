
import React, { useState, useRef, useEffect } from "react";
import { X, ExternalLink } from "lucide-react";
import img1 from '../assets/tryit/1.webp'
import img2 from '../assets/tryit/2.png'
import img3 from '../assets/tryit/3.png'
import logo from '../assets/logo.svg'

const Tryit = ({
    onClose,
    product,
    modelImages = [img1, img2, img3],
    onAddToCart,
    onShowSimilar
}) => {
    const [selectedModel, setSelectedModel] = useState(0);
    const [viewMode, setViewMode] = useState("Model");
    const videoRef = useRef(null);
    const [cameraError, setCameraError] = useState("");

    const openCamera = async () => {
        try {
            setCameraError("");

            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: "user"
                },
                audio: false,
            });

            setViewMode("Live");

            // Wait for React to render the video element
            setTimeout(() => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.play();
                } else {
                    stream.getTracks().forEach(track => track.stop());
                }
            }, 100);

        } catch (error) {
            console.error("Camera error:", error);
            setCameraError("Unable to access camera. Please allow camera permission.");
        }
    };
    const stopCamera = () => {
        if (videoRef.current?.srcObject) {
            videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
            videoRef.current.srcObject = null;
        }

        setViewMode("Model");
    };
    useEffect(() => {
        return () => {
            if (videoRef.current?.srcObject) {
                videoRef.current.srcObject
                    .getTracks()
                    .forEach((track) => track.stop());
            }
        };
    }, []);
    return (
        <>
            <section>
                <div className="fixed inset-0 z-[200] bg-black/70 flex items-center justify-center p-2 sm:p-4">

                    {/* Popup */}
                    <div className="relative bg-white w-full max-w-[560px] h-[96vh] rounded-2xl p-2 flex flex-col md:flex-row gap-3 ">

                        {/* Close button */}
                        <button
                            onClick={() => {
                                stopCamera();
                                onClose();
                            }}
                            className="absolute -top-3 z-10 -right-4 bg-black border border-white text-white rounded-full p-1"
                        >
                            <X size={15} />
                        </button>

                        {/* LEFT SIDE - Model Preview */}
                        <div className="w-full md:w-[68%] flex flex-col min-h-0 border border-gray-200 rounded-2xl">

                            {/* Main Image */}
                            <div className="relative flex-1 min-h-[350px] bg-gray-200 rounded-xl overflow-hidden">

                                {viewMode === "Live" ? (
                                    <video
                                        ref={videoRef}
                                        autoPlay
                                        playsInline
                                        muted
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                ) : (
                                    <img
                                        src={modelImages[selectedModel]}
                                        alt="Virtual try-on model"
                                        className="w-full h-full object-cover"
                                    />
                                )}

                                {/* Tanishq Logo */}
                                <div className="absolute top-0 left-2 text-red-900 font-serif text-2xl">
                                    <img src={logo} alt="" className="h-18 w-18 " />
                                </div>

                                {/* Live / Model buttons */}
                                <div className="absolute top-3 right-3 bg-black/80 rounded-full flex items-center gap-1">

                                    <button
                                        onClick={openCamera}
                                        className={`px-4 py-1 rounded-full text-white text-sm ${viewMode === "Live"
                                            ? "bg-black "
                                            : " opacity-60"
                                            }`}
                                    >
                                        Live
                                    </button>

                                    <button
                                        onClick={stopCamera}
                                        className={`px-4 py-1 rounded-full text-white text-sm ${viewMode === "Model"
                                            ? "bg-black"
                                            : "opacity-60"
                                            }`}
                                    >
                                        Model
                                    </button>

                                    {cameraError && (
                                        <p className="absolute bottom-3 left-3 right-3 bg-white text-red-700 p-2 rounded-lg text-xs">
                                            {cameraError}
                                        </p>
                                    )}
                                </div>

                            </div>

                            {/* Model Thumbnails */}
                            <div className="flex gap-3 py-3 px-1 justify-start">

                                {modelImages.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedModel(index)}
                                        className={`w-20 h-20  rounded-md overflow-hidden border-2 ${selectedModel === index
                                            ? "border-red-900"
                                            : "border-gray-200"
                                            }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`Model ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}

                            </div>

                            <p className="text-center text-[11px] font-thin text-gray-900 border-gray-300 border-t">
                                <span className="tracking-wider"> powered by
                                    <span className="tracking-[2px]"> MIRR<span className="bg-black text-white font-thin">AR</span>
                                    </span></span>
                            </p>

                        </div>

                        {/* RIGHT SIDE - Product Details */}
                        <div className="w-full md:w-[32%] flex flex-col gap-3 py-4 px-2 bg-gray-100">
                            <div className="bg-white">
                                {/* Applied Virtually */}
                                <div className="bg-red-900 text-white text-center rounded-t-2xl text-[13px] h-5 mx-1 w-37">
                                    Applied virtually
                                </div>

                                {/* Product Card */}
                                <div className="border border-red-900 rounded-xl p-3 flex flex-col items-center">

                                    {product?.image && (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-36 h-36 object-contain"
                                        />
                                    )}

                                    <p className="text-center text-xs mt-3 text-gray-700">
                                        {product?.name}
                                    </p>

                                    <button className="border rounded-lg border-gray-300 px-2 py-2 mt-4 text-sm flex items-center gap-2">
                                        Product details
                                        <ExternalLink size={14} />
                                    </button>

                                    <button
                                        onClick={onAddToCart}
                                        className="bg-red-900 text-white rounded-lg w-full py-2 mt-3 text-sm hover:bg-red-800"
                                    >
                                        Add to cart
                                    </button>

                                </div>
                            </div>
                            {/* Similar Products */}
                            <button
                                onClick={onShowSimilar}
                                className="border border-red-900 text-red-900 rounded-lg py-2 text-sm bg-white hover:bg-red-50"
                            >
                                Show Similar Products
                            </button>

                            {/* Tips */}
                            <div className="mt-auto bg-gray-50 border border-gray-300 rounded-xl p-2 text-[13px] text-gray-700">
                                <p>Tips to get best view:</p>
                                <ul className="list-disc pl-5 ">
                                    <li>Adequate Lighting</li>
                                    <li>Fast and Stable Internet</li>
                                </ul>
                            </div>

                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Tryit
