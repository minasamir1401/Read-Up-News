import React, { useState, useEffect } from "react";
import "./PWAInstallPrompt.css";
import { Download } from "lucide-react";

const PWAInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e);
      // Update UI notify the user they can install the PWA
      setIsVisible(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // Show the install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);

    // We've used the prompt, and can't use it again, throw it away
    setDeferredPrompt(null);
    setIsVisible(false);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="pwa-install-prompt">
      <div className="pwa-content">
        <div className="pwa-icon">
          <Download size={24} />
        </div>
        <div className="pwa-text">
          <h3>Install App</h3>
          <p>Install our app for a better experience</p>
        </div>
      </div>
      <div className="pwa-actions">
        <button
          className="pwa-btn pwa-btn-install"
          onClick={handleInstallClick}
        >
          Install
        </button>
        <button className="pwa-btn pwa-btn-close" onClick={handleClose}>
          Not now
        </button>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;
