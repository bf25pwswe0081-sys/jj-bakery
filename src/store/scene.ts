import { create } from 'zustand';
import { CakeItem } from '@/data/cakes';

interface SceneState {
  activeScene: number;
  scrollProgress: number; // 0 to 1 across the 7-scene hero story
  headerDark: boolean;
  cursorVariant: 'default' | 'cake' | 'button';
  selectedCake: CakeItem | null; // For detail modal
  isSearchOpen: boolean;
  isMenuOpen: boolean;
  isLoginOpen: boolean;
  isLoaded: boolean;
  loadProgress: number;
  setActiveScene: (index: number) => void;
  setScrollProgress: (progress: number) => void;
  setHeaderDark: (dark: boolean) => void;
  setCursorVariant: (variant: 'default' | 'cake' | 'button') => void;
  setSelectedCake: (cake: CakeItem | null) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setLoginOpen: (open: boolean) => void;
  setLoaded: (loaded: boolean) => void;
  setLoadProgress: (progress: number) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  activeScene: 0,
  scrollProgress: 0,
  headerDark: false,
  cursorVariant: 'default',
  selectedCake: null,
  isSearchOpen: false,
  isMenuOpen: false,
  isLoginOpen: false,
  isLoaded: false,
  loadProgress: 0,
  setActiveScene: (activeScene) => set({ activeScene }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setHeaderDark: (headerDark) => set({ headerDark }),
  setCursorVariant: (cursorVariant) => set({ cursorVariant }),
  setSelectedCake: (selectedCake) => set({ selectedCake }),
  setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),
  setMenuOpen: (isMenuOpen) => set({ isMenuOpen }),
  setLoginOpen: (isLoginOpen) => set({ isLoginOpen }),
  setLoaded: (isLoaded) => set({ isLoaded }),
  setLoadProgress: (loadProgress) => set({ loadProgress }),
}));
