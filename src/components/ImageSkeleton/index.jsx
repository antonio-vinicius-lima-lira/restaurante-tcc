import React from 'react';
import styled, { keyframes } from 'styled-components';

const keyFrameLoading = keyframes`
  0% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
`;

export const LoadingSkeleton = styled.div`
  background-color: #d6d3d1;
  border-radius: 8px;
  margin-bottom: 10px;
  min-width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};
  animation: ${keyFrameLoading} 500ms infinite alternate;
`;

const ImageSkeleton = ({ width, height }) => <LoadingSkeleton $width={width} $height={height} />;

export default ImageSkeleton;
