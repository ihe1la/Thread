.PHONY: up down reset logs demo-gif

up:
	docker compose up --build

down:
	docker compose down

# Clean seed: drops the MySQL volume so db/init SQL runs again.
reset:
	docker compose down -v
	docker compose up --build

logs:
	docker compose logs -f

# Record docs/demo.gif (5-8s loop). See scripts/capture-demo.sh —
# TODO(maintainer): verify capture settings on your OS/display first.
demo-gif:
	./scripts/capture-demo.sh
