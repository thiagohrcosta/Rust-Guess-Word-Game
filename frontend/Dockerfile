# Development image for the Next.js frontend.
# Source code is bind-mounted at /app by docker-compose.yml; node_modules comes
# from this image so it matches the container's Linux platform.
FROM node:22-bookworm-slim

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

EXPOSE 3000

# --hostname 0.0.0.0 makes the dev server reachable from outside the container.
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]
