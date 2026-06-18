# 1. Define backend runtime environment using a lightweight Node engine
FROM node:18-alpine

# Establish isolated internal app directory context
WORKDIR /app

# Copy dependency mappings and install only production modules
COPY package*.json ./
RUN npm install --production

# Transfer local server source layers into the working directory
COPY . .

# Expose the internal port matched to your environment configuration
EXPOSE 5000

# Configure application startup execution command
CMD ["node", "index.js"]