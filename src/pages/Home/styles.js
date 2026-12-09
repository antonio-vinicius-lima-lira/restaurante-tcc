import styled from 'styled-components';
import Slider from 'react-slick';

import { Text } from '../../components';

const mobile = ({ theme }) => `@media (max-width: ${theme.breakpoints.mobile})`;

export const Wrapper = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;

  ${mobile} {
    flex-direction: column;
    height: auto;
    min-height: 100vh;
    overflow: visible;
  }
`;

export const Container = styled.aside`
  display: flex;
  flex-direction: column;
  flex: none;
  background-color: ${({ theme }) => theme.colors.background};
  width: 400px;
  height: 100vh;
  overflow-y: auto;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  z-index: 1;

  ${mobile} {
    width: 100%;
    height: auto;
    overflow: visible;
    border-right: 0;
  }
`;

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Logo = styled.img`
  height: 40px;
  width: auto;
`;

export const Menu = styled.nav`
  display: flex;
  gap: 4px;
`;

export const MenuButton = styled.button`
  font: 600 14px ${({ theme }) => theme.fonts.fontFamily};
  color: ${({ theme }) => theme.colors.text};
  background: transparent;
  border: 0;
  border-radius: 8px;
  padding: 8px 10px;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Search = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: ${({ theme }) => theme.colors.surface};
  padding: 16px;

  .mdc-text-field {
    width: 100%;
  }

  .mdc-text-field__icon {
    cursor: pointer;
  }
`;

export const Intro = styled(Text)`
  margin: 0;
`;

export const Title = styled(Text)`
  margin: 4px 0 0;
`;

export const Carousel = styled(Slider)`
  margin: 0 -6px;

  .slick-slide > div {
    padding: 0 6px;
  }
`;

export const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const Chip = styled.button`
  font: 600 13px ${({ theme }) => theme.fonts.fontFamily};
  padding: 7px 12px;
  border-radius: 999px;
  cursor: pointer;
  border: 1.5px solid
    ${({ $active, theme }) => ($active ? theme.colors.primary : theme.colors.border)};
  background: ${({ $active, theme }) => ($active ? theme.colors.primary : theme.colors.surface)};
  color: ${({ $active, theme }) => ($active ? '#ffffff' : theme.colors.text)};
`;

export const List = styled.section`
  padding: 8px 16px 24px;
`;

export const ListHeader = styled.p`
  font: 400 13px ${({ theme }) => theme.fonts.fontFamily};
  color: ${({ theme }) => theme.colors.textSoft};
  margin: 12px 0 4px;
`;

export const Notice = styled.div`
  margin: 16px;
  padding: 16px;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.surface};
  border-left: 5px solid ${({ theme }) => theme.colors.primary};
  font: 400 14px/1.5 ${({ theme }) => theme.fonts.fontFamily};
  color: ${({ theme }) => theme.colors.text};

  strong {
    display: block;
    font-weight: 700;
    margin-bottom: 4px;
  }
`;

export const MapArea = styled.main`
  position: relative;
  flex: 1;
  min-width: 0;
  height: 100vh;

  ${mobile} {
    order: -1;
    flex: none;
    height: 42vh;
  }
`;

export const Details = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font: 400 15px/1.5 ${({ theme }) => theme.fonts.fontFamily};
  color: ${({ theme }) => theme.colors.text};
`;

export const DetailRow = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textSoft};

  a {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 700;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
`;

export const ActionLink = styled.a`
  font: 700 14px ${({ theme }) => theme.fonts.fontFamily};
  text-decoration: none;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1.5px solid ${({ theme }) => theme.colors.primary};
  color: ${({ $primary, theme }) => ($primary ? '#ffffff' : theme.colors.primary)};
  background: ${({ $primary, theme }) => ($primary ? theme.colors.primary : 'transparent')};

  &:hover {
    background: ${({ $primary, theme }) =>
      $primary ? theme.colors.primaryDark : theme.colors.background};
  }
`;

export const AboutText = styled.div`
  font: 400 15px/1.6 ${({ theme }) => theme.fonts.fontFamily};
  color: ${({ theme }) => theme.colors.text};

  p + p,
  ul + p {
    margin-top: 10px;
  }

  ul {
    margin: 10px 0 0 18px;
    list-style: disc;
  }

  li + li {
    margin-top: 4px;
  }
`;

export const MapPlaceholder = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 24px;
  text-align: center;
  font: 400 15px/1.5 ${({ theme }) => theme.fonts.fontFamily};
  color: ${({ theme }) => theme.colors.textSoft};
  background-color: #e7e5e4;
  background-image: radial-gradient(#d6d3d1 1.5px, transparent 1.5px);
  background-size: 22px 22px;

  strong {
    font-size: 18px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }
`;
