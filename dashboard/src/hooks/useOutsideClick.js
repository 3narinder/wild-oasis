import { useEffect, useRef } from "react";

export const useOutsideClick = (handler, listenCapturing = true) => {
  const ref = useRef();

  useEffect(
    function () {
      function handleClick(e) {
        if (!ref.current) return;

        if (ref.current.contains(e.target)) {
          return;
        }

        handler();
      }

      document.addEventListener("click", handleClick, listenCapturing);

      return () =>
        document.removeEventListener("click", handleClick, listenCapturing);
    },
    [handler, listenCapturing],
  );

  return ref;
};
