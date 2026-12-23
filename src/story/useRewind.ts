import { useCallback, useState } from "react";

const KEY = "rewind";

function read() {
  try {
    return localStorage.getItem(KEY) === "on";
  } catch {
    return false; // storage unavailable
  }
}

/** The visitor's choice: whether scrolling back rewinds the drawing. Off until they ask for it. */
export function useRewind() {
  const [rewind, setRewind] = useState(read);
  const toggle = useCallback(() => {
    setRewind(!rewind);
    try {
      localStorage.setItem(KEY, rewind ? "off" : "on");
    } catch {
      /* storage unavailable */
    }
  }, [rewind]);
  return [rewind, toggle] as const;
}
