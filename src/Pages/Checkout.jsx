import { useSelector } from "react-redux";
import InputField from "../Ui/InputField";

const Checkout = () => {
  const checkout = useSelector((state) => state.cart.cart);
  const subtotal = checkout.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingCost = 1500;
  const total = subtotal + shippingCost;

  const formatCurrency = (amount) => `₦${amount.toLocaleString()}`;

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Order Placed Successfully! (Form submission logic goes here)");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mt-8 ">
            Checkout
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Complete your purchase securely.
          </p>
        </header>

        {/* Main Grid: Forms on left, Summary on right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Shipping and Payment Forms Section */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b pb-3">
              Shipping Information
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Now you can safely use InputField here */}
                <InputField label="First Name" id="firstName" required />
                <InputField label="Last Name" id="lastName" required />
              </div>
              <InputField
                label="Email Address"
                id="email"
                type="email"
                placeholder="you@example.com"
                required
              />
              <InputField label="Street Address" id="address" required />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <InputField label="City" id="city" required />
                <InputField label="State" id="state" required />
                <InputField label="ZIP Code" id="zip" required />
              </div>

              <h2 className="text-2xl font-semibold mt-10 mb-6 text-gray-800 border-b pb-3">
                Payment Details
              </h2>

              <div className="space-y-4">
                <div className="flex items-center space-x-4 mb-2">
                  <span className="text-sm font-medium text-gray-500">
                    Accepted Cards:
                  </span>
                  {/* Mock Icons for payment methods */}
                  <i className="fab fa-cc-visa text-2xl text-blue-600"></i>
                  <i className="fab fa-cc-mastercard text-2xl text-red-600"></i>
                  <i className="fab fa-cc-paypal text-2xl text-blue-800"></i>
                  <span className="text-green-600 ml-4 flex items-center">
                    <i className="fas fa-lock mr-2"></i>
                    Secure Checkout
                  </span>
                </div>
                <InputField
                  label="Card Number"
                  id="cardNumber"
                  type="text"
                  placeholder="XXXX XXXX XXXX XXXX"
                  required
                />
                <div className="grid grid-cols-3 gap-4">
                  <InputField
                    label="Exp. Month"
                    id="expMonth"
                    placeholder="MM"
                    required
                  />
                  <InputField
                    label="Exp. Year"
                    id="expYear"
                    placeholder="YY"
                    required
                  />
                  <InputField label="CVC" id="cvc" placeholder="CVC" required />
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary Section (Unchanged) */}
          <div className="bg-white p-8 rounded-xl shadow-lg h-fit sticky top-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b pb-3">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
              {checkout.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center"
                >
                  <div className="flex items-center">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg mr-4"
                    />
                    <div>
                      <p className="font-medium text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-800">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{formatCurrency(shippingCost)}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 border-t pt-3 mt-3">
                <span>Order Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              onClick={handleSubmit}
              className="mt-8 w-full bg-green-600 text-white py-3 px-4 rounded-lg text-lg font-semibold hover:bg-green-700 shadow-md transition duration-200 transform hover:scale-105"
            >
              Place Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
