import { useEffect, useRef, useState } from "react";

const POPUP_VISIBLE_MS = 6000;
const POPUP_INTERVAL_MS = 28000;
const POPUP_INITIAL_DELAY_MS = 5000;

const WhatsAppButton = () => {
  const phoneNumber = "5492494496161";
  const message = "Hola, quiero más información.";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const [popupVisible, setPopupVisible] = useState(false);
  const hideTimeoutRef = useRef(null);

  const showPopup = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
    }
    setPopupVisible(true);
    hideTimeoutRef.current = setTimeout(() => {
      setPopupVisible(false);
    }, POPUP_VISIBLE_MS);
  };

  const hidePopup = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
    }
    setPopupVisible(false);
  };

  useEffect(() => {
    const initialTimeout = setTimeout(showPopup, POPUP_INITIAL_DELAY_MS);
    const interval = setInterval(showPopup, POPUP_INTERVAL_MS);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 flex-row-reverse">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        onClick={hidePopup}
        className="wa-button-wrapper block transition-transform duration-300 ease-out hover:scale-110 active:scale-95"
      >
        <span className="wa-button relative bg-green-500 rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-xl">
          <span className="wa-button-ring absolute inset-0 rounded-full bg-green-500" />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt=""
            className="relative w-8 h-8"
          />
        </span>
      </a>

      <div
        role="status"
        aria-live="polite"
        className={`wa-popup relative max-w-[220px] sm:max-w-[260px] bg-white text-gray-800 text-sm sm:text-base font-medium px-4 py-3 rounded-2xl shadow-xl border border-gray-100 ${
          popupVisible ? "wa-popup-visible" : "wa-popup-hidden"
        }`}
      >
        <p>¿Necesitás más información? Contactanos</p>
        <button
          type="button"
          onClick={hidePopup}
          aria-label="Cerrar mensaje"
          className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-gray-200 text-gray-600 text-xs leading-none hover:bg-gray-300 transition-colors"
        >
          ×
        </button>
        <span className="wa-popup-arrow absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-l-8 border-l-white drop-shadow-sm" />
      </div>
    </div>
  );
};

export default WhatsAppButton;
