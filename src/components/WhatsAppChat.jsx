import React from "react";
import { useLocation } from "react-router-dom";

function WhatsAppChat() {
  const { pathname } = useLocation();

  // Display the button only on these pages
  const allowedPages = ["/", "/get-started", "/contact"];

  if (!allowedPages.includes(pathname)) {
    return null;
  }

  const phoneNumber = "917396261799";

  const message = encodeURIComponent(
    "Hi! Welcome to Car Craft Garage. I would like to know more about your services."
  );

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <>
      <a
        href={whatsappURL}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-chat-button"
        aria-label="Chat with Car Craft Garage on WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          width="27"
          height="27"
          fill="white"
          aria-hidden="true"
        >
          <path d="M16.04 2.003C8.31 2.003 2.02 8.29 2.02 16.02c0 2.47.65 4.89 1.89 7.03L1.9 30l7.12-1.87a14.02 14.02 0 0 0 7.02 1.88h.01c7.73 0 14.02-6.29 14.02-14.02 0-3.75-1.46-7.27-4.11-9.92a13.93 13.93 0 0 0-9.92-4.06zm0 25.63h-.01a11.6 11.6 0 0 1-5.91-1.62l-.42-.25-4.22 1.11 1.13-4.11-.28-.43a11.62 11.62 0 0 1-1.78-6.21c0-6.45 5.25-11.7 11.7-11.7 3.13 0 6.07 1.22 8.28 3.43a11.62 11.62 0 0 1 3.42 8.28c0 6.45-5.25 11.5-11.91 11.5zm6.42-8.72c-.35-.18-2.08-1.03-2.4-1.15-.32-.12-.55-.18-.78.18-.23.35-.9 1.15-1.1 1.39-.2.23-.4.26-.75.09-.35-.18-1.49-.55-2.84-1.76-1.05-.94-1.76-2.1-1.97-2.45-.2-.35-.02-.54.15-.72.16-.15.35-.41.53-.62.18-.21.23-.35.35-.58.12-.23.06-.44-.03-.62-.09-.18-.78-1.88-1.07-2.57-.28-.67-.57-.58-.78-.59h-.67c-.23 0-.6.09-.92.44-.32.35-1.2 1.17-1.2 2.86 0 1.68 1.23 3.3 1.4 3.53.17.23 2.42 3.69 5.86 5.18.82.35 1.46.57 1.96.73.82.26 1.57.22 2.16.13.66-.1 2.08-.85 2.37-1.67.29-.82.29-1.52.2-1.67-.09-.15-.32-.24-.67-.42z" />
        </svg>

        <span>Chat with Us</span>
      </a>

      <style>{`
        .whatsapp-chat-button {
          position: fixed;
          right: 25px;
          bottom: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 23px;
          background: #ed6c10;
          color: white;
          border-radius: 50px;
          text-decoration: none;
          font-family: Arial, sans-serif;
          font-size: 14px;
          font-weight: 700;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.22);
          z-index: 9999;
          transition: all 0.3s ease;
        }

        .whatsapp-chat-button:hover {
          background: #1ebe5d;
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(37, 211, 102, 0.35);
        }

        @media (max-width: 600px) {
          .whatsapp-chat-button {
            right: 15px;
            bottom: 20px;
            padding: 12px 17px;
            font-size: 13px;
          }

          .whatsapp-chat-button svg {
            width: 24px;
            height: 24px;
          }
        }
      `}</style>
    </>
  );
}

export default WhatsAppChat;