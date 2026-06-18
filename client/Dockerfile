# === STAGE 1: Build the frontend application ===
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# === STAGE 2: Configure application serving using Nginx ===
FROM nginx:alpine
# Copy compiled static distribution folder from Stage 1 into Nginx public directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Overwrite default Nginx configs with our custom reverse proxy rules
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]