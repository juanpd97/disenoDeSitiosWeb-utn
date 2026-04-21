FROM nginx:1.27-alpine

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

COPY index.html /usr/share/nginx/html/index.html
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY img /usr/share/nginx/html/img
COPY html /usr/share/nginx/html/html
COPY bootstrap/dist/js /usr/share/nginx/html/bootstrap/dist/js

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
