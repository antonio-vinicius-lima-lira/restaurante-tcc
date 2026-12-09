import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GoogleApiWrapper, Map, Marker } from 'google-maps-react';

import { setRestaurants, setRestaurant, setStatus } from '../../redux/modules/restaurants';

// Centro de São Luís, usado se o navegador não liberar a localização
const initialCenter = { lat: -2.5307, lng: -44.3068 };

const mapContainerStyle = { position: 'absolute', width: '100%', height: '100%' };

export const MapContainer = (props) => {
  const dispatch = useDispatch();
  const [map, setMap] = useState(null);
  const { restaurants } = useSelector((state) => state.restaurants);
  const { google, query, placeId, onSelect } = props;

  const handleResults = useCallback(
    (results, status) => {
      const { OK, ZERO_RESULTS } = google.maps.places.PlacesServiceStatus;
      if (status === OK) {
        dispatch(setRestaurants(results));
        dispatch(setStatus('ok'));
      } else if (status === ZERO_RESULTS) {
        dispatch(setRestaurants([]));
        dispatch(setStatus('empty'));
      } else {
        dispatch(setRestaurants([]));
        dispatch(setStatus('error'));
      }
    },
    [dispatch, google],
  );

  const searchByQuery = useCallback(
    (currentMap, text) => {
      const service = new google.maps.places.PlacesService(currentMap);
      dispatch(setRestaurants([]));
      dispatch(setStatus('loading'));

      const request = {
        location: currentMap.center,
        radius: '5000',
        type: ['restaurant'],
        query: text,
      };

      service.textSearch(request, handleResults);
    },
    [dispatch, google, handleResults],
  );

  const getDetails = useCallback(
    (id) => {
      const service = new google.maps.places.PlacesService(map);
      dispatch(setRestaurant(null));

      const request = {
        placeId: id,
        fields: [
          'name',
          'opening_hours',
          'formatted_address',
          'formatted_phone_number',
          'rating',
          'user_ratings_total',
          'website',
          'url',
        ],
      };

      service.getDetails(request, (place, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
          dispatch(setRestaurant(place));
        }
      });
    },
    [google, map, dispatch],
  );

  useEffect(() => {
    if (query && map) {
      searchByQuery(map, query);
    }
  }, [searchByQuery, query, map]);

  useEffect(() => {
    if (placeId && map) {
      getDetails(placeId);
    }
  }, [placeId, getDetails, map]);

  const searchNearby = (currentMap, center) => {
    const service = new google.maps.places.PlacesService(currentMap);
    dispatch(setStatus('loading'));

    const request = {
      location: center,
      radius: '20000',
      type: ['restaurant'],
    };

    service.nearbySearch(request, handleResults);
  };

  function onMapReady(_, readyMap) {
    setMap(readyMap);
    searchNearby(readyMap, readyMap.center);
  }

  return (
    <Map
      google={google}
      centerAroundCurrentLocation
      initialCenter={initialCenter}
      onReady={onMapReady}
      zoom={15}
      containerStyle={mapContainerStyle}
      streetViewControl={false}
      mapTypeControl={false}>
      {restaurants.map((restaurant) => (
        <Marker
          key={restaurant.place_id}
          name={restaurant.name}
          title={restaurant.name}
          onClick={() => onSelect && onSelect(restaurant.place_id)}
          position={{
            lat: restaurant.geometry.location.lat(),
            lng: restaurant.geometry.location.lng(),
          }}
        />
      ))}
    </Map>
  );
};

export default GoogleApiWrapper({
  apiKey: process.env.REACT_APP_GOOGLE_API_KEY,
  language: 'pt-BR',
})(MapContainer);
