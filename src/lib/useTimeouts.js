import { useEffect, useRef } from 'react';

// later(fn, ms) runs fn after ms milliseconds, and cancels it if the page is left first.
export function useTimeouts() {
  const ids = useRef([]);
  useEffect(function () {
    const list = ids.current;
    return function () { list.forEach(clearTimeout); };
  }, []);
  return function later(fn, ms) {
    ids.current.push(setTimeout(fn, ms));
  };
}
