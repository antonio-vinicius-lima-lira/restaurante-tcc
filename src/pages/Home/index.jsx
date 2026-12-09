/* eslint-disable camelcase */
import React, { useMemo, useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import TextField, { Input } from '@material/react-text-field';
import MaterialIcon from '@material/react-material-icon';
import ReactStars from 'react-rating-stars-component';

import {
  RestaurantCard,
  Modal,
  Map,
  ImageCard,
  Loader,
  Text,
  ImageSkeleton as Skeleton,
} from '../../components';
import logo from '../../assets/logo.svg';
import {
  Wrapper,
  Container,
  Header,
  Logo,
  Menu,
  MenuButton,
  Search,
  Intro,
  Title,
  Carousel,
  Filters,
  Chip,
  List,
  ListHeader,
  Notice,
  MapArea,
  MapPlaceholder,
  Details,
  DetailRow,
  Actions,
  ActionLink,
  AboutText,
} from './styles';

const hasApiKey = Boolean(process.env.REACT_APP_GOOGLE_API_KEY);

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'abertos', label: 'Abertos agora' },
  { id: 'avaliados', label: 'Mais bem avaliados' },
];

const carouselSettings = {
  dots: false,
  arrows: false,
  infinite: true,
  autoplay: true,
  speed: 300,
  slidesToShow: 3,
  slidesToScroll: 1,
  responsive: [{ breakpoint: 480, settings: { slidesToShow: 2 } }],
};

const Home = () => {
  const [value, setValue] = useState('');
  const [query, setQuery] = useState('');
  const [placeId, setPlaceId] = useState(null);
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [filter, setFilter] = useState('todos');
  const { restaurants, restaurantSelected, status } = useSelector((state) => state.restaurants);
  const hasRestaurants = restaurants.length > 0;

  const openDetails = useCallback((id) => {
    setPlaceId(id);
    setOpen(true);
  }, []);

  const closeDetails = useCallback(() => setOpen(false), []);
  const closeAbout = useCallback(() => setAboutOpen(false), []);

  const topRated = useMemo(
    () =>
      [...restaurants]
        .filter((r) => r.rating)
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8),
    [restaurants],
  );

  const visibleRestaurants = useMemo(() => {
    if (filter === 'abertos') return restaurants.filter((r) => r.opening_hours?.open_now);
    if (filter === 'avaliados')
      return [...restaurants].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return restaurants;
  }, [restaurants, filter]);

  const submitSearch = () => {
    setQuery(value.trim());
    setFilter('todos');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') submitSearch();
  };

  const renderCarousel = () => {
    if (status === 'loading') return <Loader />;
    if (topRated.length < 3) return null;
    return (
      <>
        <Title size="large">Destaques na sua área</Title>
        <Carousel {...carouselSettings}>
          {topRated.map((restaurant) => (
            <ImageCard
              key={restaurant.place_id}
              restaurant={restaurant}
              onClick={() => openDetails(restaurant.place_id)}
            />
          ))}
        </Carousel>
      </>
    );
  };

  const renderList = () => {
    if (!hasApiKey) {
      return (
        <Notice>
          <strong>Mapa não configurado</strong>
          Para buscar restaurantes, defina a variável REACT_APP_GOOGLE_API_KEY com uma chave da API
          do Google Maps (Maps JavaScript API e Places API).
        </Notice>
      );
    }
    if (status === 'empty') {
      return (
        <Notice>
          <strong>Nenhum restaurante encontrado</strong>
          Tente outro termo, como o nome de um prato, de um bairro ou de um tipo de cozinha.
        </Notice>
      );
    }
    if (status === 'error') {
      return (
        <Notice>
          <strong>Não foi possível buscar agora</strong>
          Verifique a sua conexão e tente de novo em alguns instantes.
        </Notice>
      );
    }
    if (!hasRestaurants) return null;

    return (
      <List aria-label="Lista de restaurantes">
        <ListHeader>
          {visibleRestaurants.length}{' '}
          {visibleRestaurants.length === 1 ? 'restaurante' : 'restaurantes'}
          {query ? ` para "${query}"` : ' perto de você'}
        </ListHeader>
        {filter === 'abertos' && visibleRestaurants.length === 0 && (
          <ListHeader>Nenhum restaurante da lista informou que está aberto agora.</ListHeader>
        )}
        {visibleRestaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.place_id}
            restaurant={restaurant}
            onClick={() => openDetails(restaurant.place_id)}
          />
        ))}
      </List>
    );
  };

  const renderDetails = () => {
    if (!restaurantSelected) {
      return (
        <>
          <Skeleton width="70%" height="24px" />
          <Skeleton width="50%" height="16px" />
          <Skeleton width="90%" height="16px" />
          <Skeleton width="40%" height="16px" />
        </>
      );
    }

    const {
      name,
      rating,
      user_ratings_total,
      formatted_phone_number,
      formatted_address,
      website,
      url,
    } = restaurantSelected;
    const openNow = restaurantSelected.opening_hours?.open_now;
    const phoneDigits = formatted_phone_number ? formatted_phone_number.replace(/\D/g, '') : '';

    return (
      <Details>
        <Text size="large">{name}</Text>
        {rating ? (
          <DetailRow as="div" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ReactStars
              count={5}
              value={rating}
              edit={false}
              isHalf
              size={20}
              activeColor="#EA580C"
            />
            <span>
              {rating.toFixed(1)}
              {user_ratings_total ? ` (${user_ratings_total} avaliações)` : ''}
            </span>
          </DetailRow>
        ) : null}
        {openNow !== undefined && (
          <DetailRow>{openNow ? 'Aberto agora' : 'Fechado neste momento'}</DetailRow>
        )}
        {formatted_address && <DetailRow>{formatted_address}</DetailRow>}
        {formatted_phone_number && (
          <DetailRow>
            <a href={`tel:${phoneDigits}`}>{formatted_phone_number}</a>
          </DetailRow>
        )}
        <Actions>
          {url && (
            <ActionLink $primary href={url} target="_blank" rel="noopener noreferrer">
              Como chegar
            </ActionLink>
          )}
          {website && (
            <ActionLink href={website} target="_blank" rel="noopener noreferrer">
              Site do restaurante
            </ActionLink>
          )}
        </Actions>
      </Details>
    );
  };

  return (
    <Wrapper>
      <Container>
        <Header>
          <Logo src={logo} alt="Restaurantes perto de você" />
          <Menu aria-label="Menu">
            <MenuButton type="button" onClick={() => setAboutOpen(true)}>
              Sobre o projeto
            </MenuButton>
          </Menu>
        </Header>

        <Search aria-label="Buscar restaurantes">
          <Intro size="medium">
            Encontre restaurantes perto de você e veja avaliações, horário e como chegar.
          </Intro>
          <TextField
            outlined
            label="Buscar prato, restaurante ou bairro"
            onTrailingIconSelect={submitSearch}
            trailingIcon={<MaterialIcon role="button" icon="search" aria-label="Buscar" />}>
            <Input
              type="search"
              value={value}
              onKeyDown={handleKeyDown}
              onChange={(e) => setValue(e.target.value)}
            />
          </TextField>
          {hasApiKey && hasRestaurants && (
            <Filters role="group" aria-label="Filtrar lista">
              {FILTERS.map((f) => (
                <Chip
                  key={f.id}
                  type="button"
                  $active={filter === f.id}
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}>
                  {f.label}
                </Chip>
              ))}
            </Filters>
          )}
          {hasApiKey && renderCarousel()}
        </Search>

        {renderList()}
      </Container>

      <MapArea aria-label="Mapa de restaurantes">
        {hasApiKey ? (
          <Map query={query} placeId={placeId} onSelect={openDetails} />
        ) : (
          <MapPlaceholder>
            <strong>O mapa aparece aqui</strong>
            <span>Configure a chave da API do Google Maps para ver os restaurantes no mapa.</span>
          </MapPlaceholder>
        )}
      </MapArea>

      <Modal open={open} onClose={closeDetails} label="Detalhes do restaurante">
        {renderDetails()}
      </Modal>

      <Modal open={aboutOpen} onClose={closeAbout} label="Sobre o projeto">
        <AboutText>
          <Text size="large">Sobre o projeto</Text>
          <p>
            Aplicação desenvolvida como Trabalho de Conclusão de Curso em Engenharia da Computação,
            por Antônio Vinicius Lima Lira.
          </p>
          <p>Ela usa a localização do navegador e a API do Google Maps para:</p>
          <ul>
            <li>listar restaurantes próximos e marcar cada um no mapa;</li>
            <li>buscar por nome, prato ou bairro;</li>
            <li>filtrar os abertos agora e ordenar pela avaliação;</li>
            <li>mostrar endereço, telefone, horário e o caminho até o restaurante.</li>
          </ul>
          <p>Tecnologias: React, Redux, styled-components e Google Maps Places API.</p>
        </AboutText>
      </Modal>
    </Wrapper>
  );
};

export default Home;
