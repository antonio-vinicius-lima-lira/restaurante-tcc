import React from 'react';
import BaseText from './Base';

const Text = ({ children, size, textStyle, color, ...others }) => (
  <BaseText $size={size} $textStyle={textStyle} $color={color} {...others}>
    {children}
  </BaseText>
);

export default Text;
