import React, { useState } from 'react';
import ReactStars from 'react-rating-stars-component';

import { Restaurant, RestaurantInfo, Content, RestaurantPhoto, Status, Rating } from './styles';
import Text from '../Text';
import ImageSkeleton from '../ImageSkeleton';

const RestaurantCard = ({ restaurant, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const openNow = restaurant.opening_hours?.open_now;

  return (
    <Restaurant type="button" onClick={onClick} aria-label={`Ver detalhes de ${restaurant.name}`}>
      <RestaurantInfo>
        <Text size="large">{restaurant.name}</Text>
        <Rating>
          <ReactStars
            count={5}
            value={restaurant.rating || 0}
            edit={false}
            isHalf
            size={18}
            activeColor="#EA580C"
          />
          {restaurant.user_ratings_total ? <span>({restaurant.user_ratings_total})</span> : null}
        </Rating>
        <Content size="medium">{restaurant.formatted_address || restaurant.vicinity}</Content>
        {openNow !== undefined && (
          <Status $open={openNow}>{openNow ? 'Aberto agora' : 'Fechado agora'}</Status>
        )}
      </RestaurantInfo>
      <RestaurantPhoto
        $imageLoaded={imageLoaded}
        onLoad={() => setImageLoaded(true)}
        src={restaurant.photos ? restaurant.photos[0].getUrl() : restaurant.icon}
        alt=""
      />
      {!imageLoaded && <ImageSkeleton width="96px" height="96px" />}
    </Restaurant>
  );
};

export default RestaurantCard;
