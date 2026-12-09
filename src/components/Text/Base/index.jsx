import styled from 'styled-components';
import TextLarge from '../Large';
import TextMedium from '../Medium';

const BaseText = styled.p`
  line-height: 16px;
  font-size: 13px;
  margin-bottom: 6px;
  letter-spacing: 0.1px;
  font-family: ${({ theme: { fonts } }) => fonts.fontFamily};
  font-weight: normal;
  color: ${({ $color, theme: { colors } }) => $color || colors.text};
  text-transform: ${({ $textStyle }) => $textStyle || 'none'};

  ${({ $size }) => $size === 'large' && TextLarge};
  ${({ $size }) => $size === 'medium' && TextMedium};
`;

export default BaseText;
