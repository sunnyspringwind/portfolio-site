import { useEffect, useRef, useState } from "react";

const fortunes = [
  "It's okay if you don't find beauty. It's okay to give up.",
  "You will find luck in unexpected places.",
  "A thrilling time is in your immediate future.",
  "Be gentle with yourself. You're doing your best.",
  "Great things are coming your way.",
  "Someone will appreciate your quiet effort.",
];

const FortuneCookie: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [broken, setBroken] = useState(false);
  const [fortune, setFortune] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleCrack = () => {
    if (broken) return;
    setFortune(fortunes[Math.floor(Math.random() * fortunes.length)]);
    setBroken(true);
  };

  const handleClose = () => {
    setBroken(false);
    setFortune("");
  };

  const closedByProps = { closedby: "any" } as Record<string, string>;

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="rounded-md bg-yellow-400 p-2 font-semibold text-black shadow hover:bg-yellow-500"
      >
        Open Fortune Cookie 🍪
      </button>

      <dialog
        ref={dialogRef}
        {...closedByProps}
        aria-labelledby="fortune-title"
        onClose={handleClose}
        className="w-80 max-w-[calc(100%-2rem)] rounded-xl bg-slate-900 p-6 text-center text-white shadow-xl"
      >
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close fortune cookie"
          className="absolute right-2 top-2 text-gray-400 hover:text-white"
        >
          ✖
        </button>

        <h1 id="fortune-title" className="mb-4 text-xl font-semibold text-pink-300">
          Fortune Cookie
        </h1>

        <button
          type="button"
          onClick={handleCrack}
          aria-label="Crack the fortune cookie"
          autoFocus
          className="mx-auto block transition-transform hover:scale-105"
        >
          <svg viewBox="0 0 100 100" className="h-24 w-24" aria-hidden="true">
            <path
              d="M20 55a30 30 0 0 1 60 0c0 8-4 12-10 12H30c-6 0-10-4-10-12Z"
              fill="#d9a066"
              stroke="#8b5a2b"
              strokeWidth="3"
            />
            <circle cx="38" cy="48" r="3" fill="#8b5a2b" />
            <circle cx="58" cy="43" r="3" fill="#8b5a2b" />
            <circle cx="69" cy="55" r="3" fill="#8b5a2b" />
            <path d="M30 67q20 12 40 0" fill="none" stroke="#8b5a2b" strokeWidth="3" />
          </svg>
        </button>

        <p className="mt-4 font-medium text-gray-200" aria-live="polite">
          {broken ? `“${fortune}”` : "Click the cookie to reveal your fortune."}
        </p>
      </dialog>
    </>
  );
};

export default FortuneCookie;
