# Build stage
FROM node:lts-alpine AS build

WORKDIR /app

# Copy package.json and package-lock.json to the container
COPY package*.json ./

# Install dependencies
RUN npm install

ENV REACT_APP_SPRING_API_URL=https://epac-dev.fi.upm.es/api
ENV HTTPS=true
# Copy the rest of the application code
COPY . .

# CMD ["cat", ".env"]

# Build the React app
RUN npm run build

# Serve stage
FROM nginx:1.28

# Copy the built React app from the build stage to the nginx container
COPY --from=build /app/build /usr/share/nginx/html
COPY certs /etc/nginx/certs

COPY .docker/nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 443 for HTTPS
EXPOSE 443

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]