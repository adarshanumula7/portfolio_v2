# Stage 1: Build the React + Vite application
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Serve static files on port 7860 (Hugging Face Spaces default)
FROM nginxinc/nginx-unprivileged:stable-alpine

USER root

# Copy the compiled Vite build into Nginx's web root
COPY --from=builder /app/dist /usr/share/nginx/html

# Configure Nginx to listen on port 7860 with SPA fallback routing
RUN printf 'server {\n\
    listen 7860;\n\
    server_name _;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

# Grant write permissions for Hugging Face's non-root user (UID 1000)
RUN chmod -R 777 /var/cache/nginx /var/log/nginx /tmp

USER 1000

EXPOSE 7860

CMD ["nginx", "-g", "daemon off;"]