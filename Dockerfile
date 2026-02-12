# Use Node.js image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy root package.json if you have scripts here
COPY package*.json ./
RUN npm install

# Copy the full project
COPY . .

# Install and build frontend
WORKDIR /app/client
RUN npm install
# For dev mode, we can just run `npm start`
# If you want production build, use `npm run build`

EXPOSE 3000

# Start frontend in dev mode
CMD ["npm", "start"]
