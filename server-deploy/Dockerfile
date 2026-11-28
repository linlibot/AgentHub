FROM node:22-alpine
WORKDIR /app
COPY agenthub-server.mjs ./agenthub-server.mjs
RUN mkdir -p /app/data
ENV PORT=18890
ENV DATA_DIR=/app/data
EXPOSE 18890
CMD ["node", "--no-warnings", "agenthub-server.mjs"]
