import styled from 'styled-components';
import Text from '../Text';

export const Restaurant = styled.button`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  text-align: left;
  font: inherit;
  cursor: pointer;
  margin-top: 8px;
  padding: 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 5px solid transparent;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.surface};
  transition: border-color 0.15s;

  &:hover,
  &:focus-visible {
    border-left-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const RestaurantInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSoft};
`;

export const RestaurantPhoto = styled.img`
  flex: none;
  border-radius: 8px;
  width: 96px;
  height: 96px;
  object-fit: cover;
  display: ${({ $imageLoaded }) => ($imageLoaded ? 'block' : 'none')};
`;

export const Content = styled(Text)`
  margin-top: 6px;
`;

export const Status = styled.span`
  align-self: flex-start;
  font-size: 12px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 999px;
  color: ${({ $open, theme }) => ($open ? theme.colors.success : theme.colors.danger)};
  background: ${({ $open }) => ($open ? '#DCFCE7' : '#FEE2E2')};
`;
