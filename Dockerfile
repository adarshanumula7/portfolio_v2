FROM nginx:stable-alpine

WORKDIR /my-portfolio

COPY . /usr/share/nginx/html