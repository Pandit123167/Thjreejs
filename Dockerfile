# Stage 1: Build the frontend
FROM node:18-alpine as build-stage
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Setup the backend and serve frontend
FROM node:18-alpine
WORKDIR /app
COPY server/package*.json ./server/
RUN cd server && npm install
COPY server/ ./server/
COPY --from=build-stage /app/client/dist ./client/dist

# Create uploads folder
RUN mkdir -p /app/server/uploads

EXPOSE 5000
WORKDIR /app/server
CMD ["node", "index.js"]
