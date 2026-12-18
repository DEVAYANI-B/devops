
# Use an official Node.js image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --omit=dev

# Copy application code
COPY server.js ./

# Application port
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]
