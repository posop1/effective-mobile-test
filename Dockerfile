FROM node:24-alpine

WORKDIR /app

COPY package.json ./
RUN npm install

COPY tsconfig.json ./
COPY prisma.config.ts ./
COPY prisma ./prisma
RUN npm run prisma:generate

COPY src ./src
RUN npm run build

EXPOSE 3000

CMD ["sh", "-c", "npm run prisma:deploy && npm run db:seed && npm start"]
