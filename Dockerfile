# Step 1: choose a small Node image
FROM node:20-alpine

# Step 2: create a folder in the box
WORKDIR /app

# Step 3: copy project files into the box
COPY package*.json ./

# Step 4: install required packages (production only)
RUN npm ci --omit=dev

# Step 5: copy your actual code
COPY src ./src

# Step 6: set the port your app uses
ENV PORT=3000
EXPOSE 3000

# Step 7: start the app
CMD ["node", "src/server.js"]
