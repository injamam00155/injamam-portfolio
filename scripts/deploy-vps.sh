#!/bin/sh
# Rebuild and restart the portfolio container on the VPS (zero downtime for sibling stacks).
set -e
cd "$(dirname "$0")/.."
docker compose up -d --build
docker ps --filter "name=injamam-portfolio-web" --format "table {{.Names}}\t{{.Status}}\t{{.Networks}}"
