# Build stage
FROM node:lts-alpine AS build

WORKDIR /app

# Copy package.json and package-lock.json to the container
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# CMD ["cat", ".env"]

# Build the React app
RUN npm run build

# Serve stage
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY certs /etc/nginx/certs

COPY .docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 443