import React, { useEffect } from "react";
import { createPortal } from "react-dom";

export default function TopBarNotice({
  open,
  type = "success",     // "success" | "error"
  message = "",
  onClose = () => {},
  duration = 3500,      // auto-hide ms
  offset = 0            // top offset in px (e.g. 56 if you have a fixed navbar)
}) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [open, duration, onClose]);

  return createPortal(
    <div
      className={`nf-topbar ${open ? "show" : ""} ${type}`}
      role="status"
      aria-live="polite"
      style={{ top: offset }}
    >
      <div className="nf-topbar__content">
        <span>{message}</span>
        <button
          className="nf-topbar__close"
          aria-label="Close"
          onClick={onClose}
          type="button"
        >
          ×
        </button>
      </div>
    </div>,
    document.body
  );
}
