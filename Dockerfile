FROM node:18-alpine

WORKDIR /app

# install openssl for prisma
RUN apk add --no-cache openssl

COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma generate

EXPOSE 3000

CMD ["npm","run","dev"]