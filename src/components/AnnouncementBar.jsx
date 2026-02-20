import React, { useState, useEffect } from 'react';

const AnnouncementBar = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const isDismissed = localStorage.getItem('shopzen_announcement_dismissed');
        if (!isDismissed) {
            setIsVisible(true);
        }
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        localStorage.setItem('shopzen_announcement_dismissed', 'true');
    };

    if (!isVisible) return null;

    return (
        <div className="announcement-bar">
            <span>🚚 Free shipping on orders above ₹999 | Use code: <strong>SHOPZEN10</strong></span>
            <button onClick={handleDismiss} className="dismiss-btn" aria-label="Close announcement">
                ✕
            </button>
            <style dangerouslySetInnerHTML={{
                __html: `
        .announcement-bar {
          background-color: var(--primary);
          color: white;
          padding: 8px 16px;
          text-align: center;
          font-size: 0.85rem;
          position: relative;
          z-index: 1001;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .announcement-bar strong {
          margin-left: 4px;
        }
        .dismiss-btn {
          background: none;
          color: white;
          font-size: 1.2rem;
          position: absolute;
          right: 16px;
          line-height: 1;
          opacity: 0.8;
          transition: opacity 0.2s;
        }
        .dismiss-btn:hover {
          opacity: 1;
        }
      `}} />
        </div>
    );
};

export default AnnouncementBar;
