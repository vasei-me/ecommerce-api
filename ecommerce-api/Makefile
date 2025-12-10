# Makefile for Docker commands

.PHONY: help build up down logs restart clean prune test

help:
	@echo "Available commands:"
	@echo "  make build      - Build Docker images"
	@echo "  make up         - Start all services"
	@echo "  make down       - Stop all services"
	@echo "  make logs       - View logs"
	@echo "  make restart    - Restart services"
	@echo "  make clean      - Clean up containers and images"
	@echo "  make prune      - Prune Docker system"
	@echo "  make test       - Run API tests"
	@echo "  make shell      - Open shell in API container"
	@echo "  make db-shell   - Open MongoDB shell"
	@echo "  make seed       - Seed database with sample data"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

restart:
	docker-compose restart

clean:
	docker-compose down -v --remove-orphans

prune:
	docker system prune -af --volumes

test:
	docker-compose exec api npm test

shell:
	docker-compose exec api sh

db-shell:
	docker-compose exec mongodb mongosh -u admin -p password123 --authenticationDatabase admin ecommerce

seed:
	docker-compose exec api node dist/seed.js