# ------------------------------------------------------------
# Stage 1: Build the Astro app
# ------------------------------------------------------------
FROM node:alpine AS build
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build   # Creates the static `dist/` folder

# ------------------------------------------------------------
# Stage 2: Serve static files with Nginx
# ------------------------------------------------------------
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html

# Expose HTTP
EXPOSE 80

# Run Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]