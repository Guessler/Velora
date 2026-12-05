.PHONY: start frontend catalog auth

# Запустит фронтенд и оба микросервиса одновременно (по команде make)
start:
	(cd ./frontend && npm run start) & \
	(cd ./server/catalog-service && pnpm run start:dev) & \
	(cd ./server/auth-service && pnpm run start:dev) & \
	wait

# Отдельные команды, если нужно запустить только один сервис
frontend:
	cd ./frontend && npm run start

catalog:
	cd ./server/catalog-service && pnpm run start:dev

auth:
	cd ./server/auth-service && pnpm run start:dev
