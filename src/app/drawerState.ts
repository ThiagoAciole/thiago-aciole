import type { Location } from "react-router-dom";

export interface DrawerState {
  /** Página que continua renderizada por trás da gaveta de projeto. */
  backgroundLocation?: Location;
  /** Navegação que não deve rolar a página para o topo (ao fechar a gaveta). */
  keepScroll?: boolean;
}

export function getDrawerState(state: unknown): DrawerState {
  return state && typeof state === "object" ? (state as DrawerState) : {};
}
