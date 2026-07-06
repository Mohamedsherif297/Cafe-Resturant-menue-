import { useState, useEffect } from 'react';

export type HashView =
  | { type: 'home' }
  | { type: 'category'; categoryId: string }
  | { type: 'meal'; mealId: string }
  | { type: 'favorites' };

export function parseHash(hash: string): HashView {
  const cleanHash = hash.replace(/^#\/?/, '');
  if (!cleanHash || cleanHash === 'home') {
    return { type: 'home' };
  }
  if (cleanHash === 'favorites') {
    return { type: 'favorites' };
  }
  if (cleanHash.startsWith('category/')) {
    const categoryId = cleanHash.split('/')[1];
    return { type: 'category', categoryId };
  }
  if (cleanHash.startsWith('meal/')) {
    const mealId = cleanHash.split('/')[1];
    return { type: 'meal', mealId };
  }
  return { type: 'home' };
}

export function useHashRouter() {
  const [currentView, setCurrentView] = useState<HashView>(() => parseHash(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentView(parseHash(window.location.hash));
      // Scroll to top on navigation, except if target has custom scroll behavior
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (hash: string) => {
    window.location.hash = hash.startsWith('#') ? hash : `#${hash}`;
  };

  return { currentView, navigate };
}
