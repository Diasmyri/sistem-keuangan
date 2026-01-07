# Gunakan image nginx yang ringan sebagai dasar
FROM nginx:alpine

# Salin semua file proyek (index.html, style.css, script.js) ke folder web server nginx
COPY . /usr/share/nginx/html

# Port 80 adalah port default web server
EXPOSE 80

# Jalankan Nginx secara default
CMD ["nginx", "-g", "daemon off;"]