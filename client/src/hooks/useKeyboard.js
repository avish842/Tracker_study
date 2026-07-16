import { useEffect, useCallback } from 'react';

export function useKeyboard(keyMap) {
  const handleKeyDown = useCallback(
    (event) => {
      const key = [];
      if (event.ctrlKey || event.metaKey) key.push('ctrl');
      if (event.shiftKey) key.push('shift');
      if (event.altKey) key.push('alt');
      key.push(event.key.toLowerCase());

      const combo = key.join('+');

      if (keyMap[combo]) {
        event.preventDefault();
        keyMap[combo](event);
      }
    },
    [keyMap]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}

export default useKeyboard;
