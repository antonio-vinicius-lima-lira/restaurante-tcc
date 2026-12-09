import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

import ImageSkeleton from '../ImageSkeleton';

export const Card = styled.button`
  position: relative;
  display: flex;
  align-items: flex-end;
  width: 100%;
  height: 96px;
  padding: 8px;
  border: 0;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  text-align: left;
  background-image:
    linear-gradient(to top, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0) 65%),
    url(${({ $photo }) => $photo});
  background-size: cover;
  background-position: center;
`;

const Name = styled.span`
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.2;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ImageCard = ({ restaurant, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const image = restaurant.photos ? restaurant.photos[0].getUrl() : restaurant.icon;

  useEffect(() => {
    const imageLoader = new Image();
    imageLoader.src = image;
    imageLoader.onload = () => setImageLoaded(true);
  }, [image]);

  if (!imageLoaded) return <ImageSkeleton width="100%" height="96px" />;

  return (
    <Card type="button" $photo={image} onClick={onClick} aria-label={`Ver ${restaurant.name}`}>
      <Name>{restaurant.name}</Name>
    </Card>
  );
};

export default ImageCard;
