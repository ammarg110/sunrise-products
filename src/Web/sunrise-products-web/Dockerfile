FROM node:22-alpine AS build
WORKDIR /app
COPY src/Web/sunrise-products-web/package*.json ./
RUN npm install
COPY src/Web/sunrise-products-web/ .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist/sunrise-products-web/browser /usr/share/nginx/html
EXPOSE 80
