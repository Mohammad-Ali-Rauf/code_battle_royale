# ===== BASE IMAGE =====
FROM node:lts-alpine AS base
WORKDIR /app
RUN apk add --no-cache python3 g++ make

# ===== DEPENDENCIES (cache-friendly) =====
FROM base AS deps
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# ===== APP CODE =====
FROM deps AS builder
COPY . .

# Build the app
RUN yarn build

# ===== FINAL IMAGE =====
FROM node:lts-alpine AS final
WORKDIR /app
COPY --from=builder /app ./

EXPOSE 3000
CMD ["yarn", "start"]
