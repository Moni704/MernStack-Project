import { useEffect } from "react";
import "./Dialog.css";

export default function Dialog({ isOpen, onClose, title, message, type = "info" }) {
    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === "Escape" && isOpen) {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscape);
        return () => document.removeEventListener("keydown", handleEscape);
    }, [isOpen, onClose]);

    // Prevent body scroll when dialog is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const getIcon = () => {
        switch (type) {
            case "success":
                return "✓";
            case "error":
                return "✕";
            case "warning":
                return "⚠";
            default:
                return "ℹ";
        }
    };

    return (
        <div className="dialog-overlay" onClick={onClose}>
            <div className="dialog-container" onClick={(e) => e.stopPropagation()}>
                <div className={`dialog-icon ${type}`}>
                    {getIcon()}
                </div>

                <h2 className="dialog-title">{title}</h2>
                <p className="dialog-message">{message}</p>

                <button className="dialog-close-btn" onClick={onClose}>
                    OK
                </button>
            </div>
        </div>
    );
}
