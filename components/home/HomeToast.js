"use client";
import { useEffect, useState } from "react";

// Confirmation affichée sur l'accueil après l'envoi du formulaire d'estimation
export default function HomeToast({ text }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (!localStorage.getItem("showSuccessToast")) return;
      localStorage.removeItem("showSuccessToast");
    } catch { return; }
    setShow(true);
    const t = setTimeout(() => setShow(false), 10000);
    return () => clearTimeout(t);
  }, []);
  return show ? <div className="toast" role="status">✓ {text}</div> : null;
}
