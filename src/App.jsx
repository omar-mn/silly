import React, { useEffect, useState } from "react";

const stickers = [
  "/stickers/st1.webp",
  "/stickers/st2.webp",
  "/stickers/st3.webp",
  "/stickers/st5.webp",
  "/stickers/st6.webp",
];

const STICKER_INTERVAL = 10000;
const FADE_DURATION = 600;

export default function App() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (stickers.length < 2) return;

    let fadeTimeout;

    const interval = setInterval(() => {
      setVisible(false);

      const fadeDuration = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? 0
        : FADE_DURATION;

      fadeTimeout = setTimeout(() => {
        setIndex((current) => (current + 1) % stickers.length);
      }, fadeDuration);
    }, STICKER_INTERVAL);

    return () => {
      clearInterval(interval);
      clearTimeout(fadeTimeout);
    };
  }, []);

  function handleError() {
    setVisible(false);
    setIndex((current) => (current + 1) % stickers.length);
  }

  return (
    <main className="screen">
      <img
        className={visible ? "sticker visible" : "sticker"}
        src={stickers[index]}
        alt=""
        draggable="false"
        onLoad={() => setVisible(true)}
        onError={handleError}
      />
    </main>
  );
}
