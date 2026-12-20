
# STAGE 1: Build Angular application
FROM node:20-alpine AS build

WORKDIR /app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy Angular source code
COPY . .

# Build Angular application
RUN npm run build


# STAGE 2: Serve application with Nginx
FROM nginx:alpine

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

RUN rm -rf /usr/share/nginx/html/*

COPY --from=build /app/dist/netflix-clone/browser/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
