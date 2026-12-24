FROM node:22-alpine
LABEL newt.jeu=1
WORKDIR /app
COPY server.js package.json ./
COPY node_modules ./node_modules
COPY public ./public
ENV HOST=0.0.0.0 PORT=8095 NODE_ENV=production NEWT_DATA=/data
RUN mkdir /data && chown node:node /data
VOLUME /data
USER node
EXPOSE 8095
CMD ["node","server.js"]
