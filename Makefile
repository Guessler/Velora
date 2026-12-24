.PHONY: start frontend catalog auth install

# Запускает фронтенд и все microservices одновременно (по команде make).
start:
	(cd ./frontend && npm run dev) & \
	(cd ./services/catalog-service && pnpm run start:dev) & \
	(cd ./services/auth-service && pnpm run start:dev) & \
	wait

# Отдельные команды, если нужно запустить только один сервис.
frontend:
	cd ./frontend && npm run dev

catalog:
	cd ./services/catalog-service && pnpm run start:dev

auth:
	cd ./services/auth-service && pnpm run start:dev

# Устанавливает зависимости во всех проектах репозитория.
install:
	cd ./frontend && npm install
	cd ./services/catalog-service && pnpm install
	cd ./services/auth-service && pnpm install
