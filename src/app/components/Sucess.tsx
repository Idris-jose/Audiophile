

export default function Success() {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
                <h2 className="text-2xl font-bold mb-4">Thank You for Your Order!</h2>
                <p className="mb-6">Your order has been successfully placed. We appreciate your business!</p>
                <button className="bg-[#D87D4A] text-white px-6 py-2 rounded hover:bg-[#fbaf85] transition">
                    Continue Shopping
                </button>
            </div>
        </div>
    );
}