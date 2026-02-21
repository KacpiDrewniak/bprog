import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';

/**
 * Hook zwracający, czy klawiatura jest aktualnie widoczna.
 * Na Androidzie działają tylko keyboardDidShow / keyboardDidHide.
 */
export function useKeyboardVisible(): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', () => {
      setIsVisible(true);
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setIsVisible(false);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return isVisible;
}
