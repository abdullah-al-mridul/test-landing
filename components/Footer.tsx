import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container-custom grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
        <div className="col-span-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-6 text-primary font-bold text-2xl"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              R
            </div>
            readme
          </Link>
          <p className="text-gray-500 mb-6 max-w-sm">
            ReadMe helps you build a developer hub that your users will love.
            Interactive, personalized, and always up-to-date.
          </p>
          <div className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} ReadMe. All rights reserved.
          </div>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-6">Product</h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Documentation
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                API Reference
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Governance
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Customization
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-6">Resources</h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Webinars
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Case Studies
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Help Center
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-6">Company</h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Careers
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Legal
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-gray-500 hover:text-primary transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-custom text-center pt-8 border-t border-gray-50">
        <p className="text-gray-300 text-sm">Made with ❤️ for developers</p>
      </div>
    </footer>
  );
}
