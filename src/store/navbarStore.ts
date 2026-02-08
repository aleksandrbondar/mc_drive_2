import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface NavbarState {
  isOpen: boolean;
}

interface NavbarActions {
  setIsOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  toggle: () => void;
  open: () => void;
  close: () => void;
}

type NavbarStore = NavbarState & NavbarActions;

const initialState: NavbarState = {
  isOpen: false,
};

export const useNavbarStore = create<NavbarStore>()(
  devtools(
    (set) => ({
      ...initialState,

      setIsOpen: (open) =>
        set(
          (state) => ({
            isOpen: typeof open === 'function' ? open(state.isOpen) : open,
          }),
          false,
          'navbar/setIsOpen'
        ),

      toggle: () =>
        set(
          (state) => ({ isOpen: !state.isOpen }),
          false,
          'navbar/toggle'
        ),

      open: () =>
        set({ isOpen: true }, false, 'navbar/open'),

      close: () =>
        set({ isOpen: false }, false, 'navbar/close'),
    }),
    {
      name: 'navbar-store',
      enabled: process.env.NODE_ENV === 'development',
    }
  )
);

export const selectIsOpen = (state: NavbarStore) => state.isOpen;

export const useNavbarIsOpen = () => useNavbarStore(selectIsOpen);
export const useNavbarActions = () =>
  useNavbarStore((state) => ({
    setIsOpen: state.setIsOpen,
    toggle: state.toggle,
    open: state.open,
    close: state.close,
  }));