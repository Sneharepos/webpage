import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="w-full text-center">
        <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="flex items-center justify-center">
            <span className="ml-2 text-lg font-bold hover:text-rose-700">RentEase</span>
          </Link>
          <div className="flex mt-4 sm:mt-0">
            <Link to="/" className="mr-4 hover:text-rose-700">
              About
            </Link>
            <Link to="/" className="mr-4 hover:text-rose-700">
              Privacy Policy
            </Link>
            <Link 
            className="hover:text-rose-700"
            to="/">Contact</Link>
          </div>
        </div>
        <hr className="my-4 border-t border-gray-300" />
        <div className="text-gray-600 text-sm">
          © {new Date().getFullYear()} RentEase. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
