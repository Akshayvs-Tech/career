FROM node:26-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:26-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build --chown=node:node /app ./
RUN mkdir -p data && chown node:node data
USER node
# Used only when SHEET_WEBHOOK_URL is not set.
VOLUME /app/data
EXPOSE 3000
CMD ["npm", "start"]
