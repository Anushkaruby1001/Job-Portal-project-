import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-t-gray-200 py-8">
      <div className="text-center">
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-bold">Job Hunt</h2>
          <p className="text-sm">&copy; 2024 Your Company. All rights reserved.</p>
        </div>

        <div className="flex justify-center space-x-4 mt-4 md:mt-0">
          <a
            href="https://facebook.com"
            className="hover:text-gray-400"
            aria-label="Facebook"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.676 0H1.324C.593 0 0 .592 0 1.324v21.352C0 23.408.593 24 1.324 24H12.82V14.706h-3.13v-3.622h3.13V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.464.098 2.796.142v3.24l-1.918.001c-1.504 0-1.794.715-1.794 1.763v2.312h3.587l-.467 3.622h-3.12V24h6.116C23.407 24 24 23.408 24 22.676V1.324C24 .592 23.407 0 22.676 0z" />
            </svg>
          </a>

          <a
            href="https://twitter.com"
            className="hover:text-gray-400"
            aria-label="Twitter"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557a9.835 9.835 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.864 9.864 0 0 1-3.127 1.195A4.918 4.918 0 0 0 16.616 3c-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.125-4.09-.205-7.719-2.165-10.148-5.144a4.822 4.822 0 0 0-.664 2.475 4.917 4.917 0 0 0 2.188 4.096 4.904 4.904 0 0 1-2.228-.616v.062c0 2.385 1.693 4.374 3.946 4.827a4.902 4.902 0 0 1-2.224.085 4.928 4.928 0 0 0 4.6 3.42A9.867 9.867 0 0 1 0 19.54a13.94 13.94 0 0 0 7.548 2.212c9.142 0 14.307-7.721 13.995-14.646A9.935 9.935 0 0 0 24 4.557z" />
            </svg>
          </a>

          <a
            href="https://linkedin.com"
            className="hover:text-gray-400"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.039-1.852-3.039-1.853 0-2.136 1.445-2.136 2.939v5.669H9.35V9h3.415v1.561h.049c.476-.899 1.637-1.848 3.368-1.848 3.599 0 4.265 2.368 4.265 5.455v6.284zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.856 20.452H3.82V9h3.037v11.452zM22.225 0H1.771C.792 0 0 .771 0 1.723v20.555C0 23.228.792 24 1.771 24h20.451C23.2 24 24 23.228 24 22.278V1.723C24 .771 23.2 0 22.225 0z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
