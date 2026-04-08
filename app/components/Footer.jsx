export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-12 pb-6 mt-10 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-8">
          
          {/* About Section - Enhanced */}
          <div className="space-y-4 transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold">M</span>
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                MallShop
              </h2>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Your one-stop destination for fashion, electronics, groceries,
              and more. Experience the best shopping with us.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-purple-500 transition-colors duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-purple-500 transition-colors duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-purple-500 transition-colors duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.23 0H1.77C.79 0 0 .77 0 1.77v20.46C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.77V1.77C24 .79 23.21 0 22.23 0zM7.08 20.31H3.55V8.97h3.53v11.34zM5.31 7.48c-1.13 0-2.05-.92-2.05-2.05s.92-2.05 2.05-2.05 2.05.92 2.05 2.05-.92 2.05-2.05 2.05zm14.99 12.83h-3.53v-5.51c0-1.31-.02-2.99-1.82-2.99s-2.1 1.42-2.1 2.89v5.61h-3.53V8.97h3.39v1.55h.05c.47-.89 1.62-1.82 3.33-1.82 3.56 0 4.22 2.34 4.22 5.39v6.22z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links - Enhanced */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold relative inline-block">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Quick Links
              </span>
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"></span>
            </h2>
            <ul className="space-y-3 text-sm text-gray-300">
              {['Home', 'About', 'Shops', 'Contact'].map((item, index) => (
                <li key={item}>
                  <a 
                    href={`/${item.toLowerCase()}`} 
                    className="group flex items-center space-x-2 hover:text-purple-400 transition-colors duration-300"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-purple-400 transition-all duration-300"></span>
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - Enhanced */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold relative inline-block">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Contact Us
              </span>
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"></span>
            </h2>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start space-x-3 group hover:text-purple-400 transition-colors duration-300">
                <span className="text-purple-400">📍</span>
                <span>Sarojini Devi Road, India</span>
              </div>
              <div className="flex items-center space-x-3 group hover:text-purple-400 transition-colors duration-300">
                <span className="text-purple-400">📞</span>
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 group hover:text-purple-400 transition-colors duration-300">
                <span className="text-purple-400">📧</span>
                <span>support@mallshop.com</span>
              </div>
            </div>
          </div>

          {/* Newsletter - Enhanced */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold relative inline-block">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Newsletter
              </span>
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400"></span>
            </h2>
            <p className="text-sm text-gray-300">
              Subscribe to get latest offers and updates.
            </p>
            <div className="flex flex-col space-y-2">
              <div className="flex group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 text-black rounded-l-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300"
                />
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-r-lg hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 font-medium">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-400">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Enhanced */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2026 MallShop. All Rights Reserved.
            </p>
            <p className="text-sm text-gray-400 group">
              Designed with 
              <span className="text-red-400 mx-1 group-hover:scale-125 inline-block transition-transform duration-300">❤️</span> 
              using 
              <span className="text-purple-400 mx-1">Next.js</span> 
              & 
              <span className="text-pink-400 ml-1">Tailwind CSS</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}