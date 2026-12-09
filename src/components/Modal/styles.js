import styled from 'styled-components';

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  background: rgba(28, 25, 23, 0.55);
  backdrop-filter: blur(4px);
  z-index: 999;
`;
Overlay.displayName = 'Overlay';

export const Dialog = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: calc(100% - 64px);
  overflow-y: auto;
  width: 100%;
  max-width: 480px;
  padding: 28px 24px 24px;
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 20px 50px rgba(28, 25, 23, 0.3);
  border-radius: 14px;
`;
Dialog.displayName = 'Dialog';

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 12px;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  font-size: 26px;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textSoft};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;
