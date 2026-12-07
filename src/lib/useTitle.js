import { useEffect } from 'react';

// Sets the browser tab title for a page.
export function useTitle(title) {
  useEffect(function () { document.title = title; }, [title]);
}
