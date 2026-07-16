import { useEffect, useCallback } from 'react';
import useTimerStore from '../store/timerStore';

export function useTimer() {
  const store = useTimerStore();

  const toggle = useCallback(() => {
    if (store.isRunning) {
      store.pause();
    } else if (store.isPaused) {
      store.resume();
    } else {
      store.start();
    }
  }, [store.isRunning, store.isPaused]);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      // Don't stop the timer on unmount — it should keep running globally
    };
  }, []);

  return {
    ...store,
    toggle,
  };
}

export default useTimer;
