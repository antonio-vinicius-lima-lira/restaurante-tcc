# Restaurantes perto de você

Aplicação web desenvolvida como **Trabalho de Conclusão de Curso (TCC)** em Engenharia da Computação, por **Antônio Vinicius Lima Lira**.

A aplicação usa a localização do navegador e a API do Google Maps para encontrar restaurantes próximos, mostrar cada um no mapa e exibir informações como avaliação, horário de funcionamento, endereço, telefone e rota até o local.

## Funcionalidades

- Lista de restaurantes próximos, com avaliação em estrelas, endereço e foto
- Marcadores no mapa; ao clicar em um marcador, os detalhes do restaurante se abrem
- Busca por nome, prato ou bairro (tecla Enter ou ícone de lupa)
- Filtros: todos, abertos agora e mais bem avaliados
- Carrossel com os destaques da região
- Janela de detalhes com avaliação, horário, telefone clicável, site e botão "Como chegar"
- Mensagens claras quando não há resultados, quando a busca falha ou quando a chave da API não está configurada
- Layout responsivo: no celular, o mapa fica no topo e a lista logo abaixo
- Janela "Sobre o projeto" no menu

## Tecnologias

- React 18
- Redux e React Redux
- styled-components
- google-maps-react (Google Maps JavaScript API e Places API)
- react-slick (carrossel), react-lottie (animação de carregamento) e Material Components

## Como rodar localmente

1. Crie uma chave no [Google Cloud Console](https://console.cloud.google.com/) com a **Maps JavaScript API** e a **Places API** ativadas.
2. Na raiz do projeto, crie um arquivo `.env` com:

   ```
   REACT_APP_GOOGLE_API_KEY=sua_chave_aqui
   ```

3. Instale as dependências e inicie:

   ```bash
   npm install --legacy-peer-deps
   npm start
   ```

4. Abra http://localhost:3000 e permita o acesso à localização.

## Publicação

O projeto é publicado no GitHub Pages pelo fluxo em `.github/workflows/deploy.yml`, que gera o build a cada envio para o ramo `main`.

Para o mapa funcionar no site publicado, cadastre a chave em **Settings > Secrets and variables > Actions** com o nome `REACT_APP_GOOGLE_API_KEY`. Como a chave fica visível no navegador, restrinja-a no Google Cloud ao endereço do site (por exemplo, `https://antonio-vinicius-lima-lira.github.io/*`).

## Estrutura

```
src/
  components/   Componentes reutilizáveis (cards, mapa, modal, textos)
  pages/Home/   Página principal, com menu, busca, filtros e lista
  redux/        Estado global dos restaurantes
  theme.js      Cores, fontes e pontos de quebra do layout
```
