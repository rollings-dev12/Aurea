const Footer = () => {
  return (
    <footer className="bg-green-950 text-gray-200 py-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-[poppins] font-bold text-white">
            Aurea
          </h2>
          <p className="mt-3 text-sm text-gray-300">
            Clean, intentional skincare for real glow. Crafted with care, backed
            by science.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Shop
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Shipping
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Return Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">
            Stay Updated
          </h3>
          <p className="text-sm text-gray-300 mb-4">
            Get early access to sales, new products & skincare tips.
          </p>

          <div className="flex items-center bg-green-900 rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 bg-transparent text-gray-200 placeholder-gray-400 focus:outline-none"
            />
            <button className="px-4 py-2 bg-green-700 hover:bg-green-800 transition text-sm font-medium">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 border-t border-green-800 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Aurea. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
