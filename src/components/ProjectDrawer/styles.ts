import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const slideUp = keyframes`
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
`;

export const DrawerBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(9, 9, 11, 0.72);
  animation: ${fadeIn} 0.2s ease both;
`;

// A animação termina sem transform residual: assim os elementos position: fixed
// dos showcases (ex.: lightbox da galeria) continuam ancorados na viewport.
export const DrawerSheet = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  top: 2.5vh;
  margin: 0 auto;
  width: min(1200px, calc(100% - 2rem));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--canvas);
  border: 1px solid var(--hairline-strong);
  border-bottom: none;
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -30px 80px -30px rgba(0, 0, 0, 0.7);
  animation: ${slideUp} 0.38s cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const DrawerBar = styled.div`
  position: relative;
  flex-shrink: 0;
  height: 3.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--hairline);
`;

export const DrawerGrabber = styled.span`
  width: 44px;
  height: 5px;
  border-radius: 999px;
  background: var(--hairline-strong);
`;

// Só o conteúdo rola: a barra superior fica fixa, e a barra de rolagem
// aparece apenas ao lado do conteúdo.
export const DrawerBody = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;

  /* Barra de rolagem minimalista: fina, sem setas, só o polegar aparece. */
  scrollbar-width: thin;
  scrollbar-color: var(--hairline-strong) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-button {
    display: none;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--hairline-strong);
    border-radius: 999px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--ink-subtle);
  }
`;

export const DrawerCloseButton = styled.button`
  position: absolute;
  right: 1.25rem;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: 38px;
  padding: 0 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--hairline-strong);
  background: var(--surface);
  color: var(--ink);
  font-size: 0.85rem;
  font-weight: 600;
  transition: background-color 0.18s ease;

  &:hover {
    background: var(--surface-hover);
  }
`;
