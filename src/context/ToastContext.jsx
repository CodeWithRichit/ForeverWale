import { createContext, useCallback, useContext, useRef, useState } from 'react';

// toast('message') shows a small pop-up at the bottom of the screen for 2.5 seconds.
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toastState, setToastState] = useState(null);   // { message, show }
  const timers = useRef([]);

  const toast = useCallback(function (message) {
    timers.current.forEach(clearTimeout);
    setToastState({ message: message, show: false });
    timers.current = [
      setTimeout(function () { setToastState({ message: message, show: true }); }, 10),
      setTimeout(function () { setToastState(null); }, 2600)
    ];
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {toastState && <div className={'toast' + (toastState.show ? ' show' : '')}>{toastState.message}</div>}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
