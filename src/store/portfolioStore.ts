import { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';
import { PORTFOLIO_ITEMS } from '../data';
import type { PortfolioItem } from '../types';

const PORTFOLIO_STORE_KEY = 'portfolio_content_v1';

// We merge default data with stored data
export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const stored = await get(PORTFOLIO_STORE_KEY);
  if (stored && Array.isArray(stored)) {
    // Merge stored items with default ones (in case new defaults were added)
    return PORTFOLIO_ITEMS.map(defaultItem => {
      const storedItem = stored.find((item: any) => item.id === defaultItem.id);
      return storedItem ? { ...defaultItem, ...storedItem } : defaultItem;
    });
  }
  return PORTFOLIO_ITEMS;
}

export async function savePortfolioItem(id: number, updates: Partial<PortfolioItem>) {
  const currentItems = await getPortfolioItems();
  const updatedItems = currentItems.map(item => 
    item.id === id ? { ...item, ...updates } : item
  );
  await set(PORTFOLIO_STORE_KEY, updatedItems);
  window.dispatchEvent(new CustomEvent('portfolio_update', { detail: updatedItems }));
}

export function usePortfolioItems() {
  const [items, setItems] = useState<PortfolioItem[]>(PORTFOLIO_ITEMS);

  useEffect(() => {
    getPortfolioItems().then(setItems);

    const handleUpdate = (e: CustomEvent<PortfolioItem[]>) => {
      setItems(e.detail);
    };

    window.addEventListener('portfolio_update', handleUpdate as EventListener);
    return () => window.removeEventListener('portfolio_update', handleUpdate as EventListener);
  }, []);

  return items;
}

export function usePortfolioItem(id: number) {
  const items = usePortfolioItems();
  return items.find(item => item.id === id);
}
