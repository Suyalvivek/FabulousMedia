import { useEffect } from "react";

export default function FluidCursor() {
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.className =
      "fixed top-0 left-0 w-32 h-32 rounded-full pointer-events-none blur-2xl bg-white/10 transition-transform duration-75 z-50";
    document.body.appendChild(cursor);

    const move = (e) => {
      cursor.style.transform = `translate(${e.clientX - 64}px, ${e.clientY - 64}px)`;
    };

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      cursor.remove();
    };
  }, []);

  return null;
}