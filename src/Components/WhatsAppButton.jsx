import { useEffect, useRef, useState } from "react";

const POPUP_VISIBLE_MS = 6000;
const POPUP_INTERVAL_MS = 28000;
const POPUP_INITIAL_DELAY_MS = 5000;
const SCROLL_THRESHOLD = 400;

const WhatsAppButton = () => {
  const phoneNumber = "5492494496161";
  const message = "Hola, quiero más información.";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const [isVisible, setIsVisible] = useState(false);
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

  // El botón aparece recién después de 400px de scroll, con fade.
  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // El popup solo empieza a mostrarse una vez que el botón ya es visible.
  useEffect(() => {
    if (!isVisible) return undefined;

    const initialTimeout = setTimeout(showPopup, POPUP_INITIAL_DELAY_MS);
    const interval = setInterval(showPopup, POPUP_INTERVAL_MS);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, [isVisible]);

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex flex-row-reverse items-center gap-3 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        onClick={hidePopup}
        tabIndex={isVisible ? 0 : -1}
        className="wa-button-wrapper block transition-transform duration-300 ease-out hover:scale-110 active:scale-95"
      >
        <span className="wa-button relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-green-500">
          <span className="wa-button-ring absolute inset-0 rounded-full bg-green-500" />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt=""
            className="relative w-7"
          />
        </span>
      </a>

      <div
        role="status"
        aria-live="polite"
        className={`wa-popup relative max-w-[220px] rounded-2xl border border-gray-100 bg-white px-4 py-3 text-sm font-medium text-gray-800 shadow-md sm:max-w-[260px] sm:text-base ${
          popupVisible ? "wa-popup-visible" : "wa-popup-hidden"
        }`}
      >
        <p>¿Necesitás más información? Contactanos</p>
        <button
          type="button"
          onClick={hidePopup}
          aria-label="Cerrar mensaje"
          tabIndex={isVisible && popupVisible ? 0 : -1}
          className="absolute -top-2 -left-2 h-6 w-6 rounded-full bg-gray-200 text-xs leading-none text-gray-600 transition-colors hover:bg-gray-300"
        >
          ×
        </button>
        <span className="wa-popup-arrow absolute top-1/2 -right-2 h-0 w-0 -translate-y-1/2 border-y-8 border-l-8 border-y-transparent border-l-white drop-shadow-sm" />
      </div>
    </div>
  );
};

export default WhatsAppButton;
