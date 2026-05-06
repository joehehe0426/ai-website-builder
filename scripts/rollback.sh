#!/usr/bin/env bash
# ============================================
# Vercel Rollback Script
# ============================================
# Rolls back a Vercel deployment to a specified version
# or to the last known good deployment.
#
# Prerequisites:
#   - Vercel CLI installed (npm i -g vercel)
#   - VERCEL_TOKEN environment variable set
#   - VERCEL_ORG_ID and VERCEL_PROJECT_ID set
#
# Usage:
#   ./scripts/rollback.sh                    # Interactive mode
#   ./scripts/rollback.sh --list             # List recent deployments
#   ./scripts/rollback.sh --to <deploy-url>  # Rollback to specific URL
#   ./scripts/rollback.sh --last-good        # Rollback to last good deploy
#   ./scripts/rollback.sh --confirm          # Skip confirmation prompts
# ============================================

set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

# Configuration
VERCEL_TOKEN="${VERCEL_TOKEN:-}"
VERCEL_ORG_ID="${VERCEL_ORG_ID:-}"
VERCEL_PROJECT_ID="${VERCEL_PROJECT_ID:-}"
CONFIRM="${CONFIRM:-false}"

# Parse arguments
LIST_MODE=false
TARGET_URL=""
LAST_GOOD=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --list) LIST_MODE=true; shift ;;
    --to) TARGET_URL="$2"; shift 2 ;;
    --last-good) LAST_GOOD=true; shift ;;
    --confirm) CONFIRM=true; shift ;;
    --help | -h)
      echo "Usage: $0 [--list] [--to <url>] [--last-good] [--confirm]"
      echo ""
      echo "Options:"
      echo "  --list            List recent deployments"
      echo "  --to <url>        Rollback to a specific deployment URL"
      echo "  --last-good       Rollback to the last successful deployment"
      echo "  --confirm         Skip confirmation prompt"
      exit 0
      ;;
    *) echo "Unknown option: $1"; exit 1 ;;
  esac
done

# Validate prerequisites
check_prereqs() {
  if ! command -v vercel &> /dev/null; then
    echo -e "${RED}Error: Vercel CLI is not installed.${NC}"
    echo "Install it with: npm install --global vercel@latest"
    exit 1
  fi

  if [ -z "$VERCEL_TOKEN" ]; then
    echo -e "${RED}Error: VERCEL_TOKEN environment variable is not set.${NC}"
    echo "Set it with: export VERCEL_TOKEN=your_token"
    exit 1
  fi

  if [ -z "$VERCEL_ORG_ID" ] || [ -z "$VERCEL_PROJECT_ID" ]; then
    echo -e "${YELLOW}Warning: VERCEL_ORG_ID or VERCEL_PROJECT_ID not set.${NC}"
    echo "Attempting to detect from Vercel..."
  fi
}

# List recent deployments
list_deployments() {
  echo -e "${CYAN}Recent deployments:${NC}"
  echo ""

  vercel list \
    --token="$VERCEL_TOKEN" \
    --scope="$VERCEL_ORG_ID" 2>/dev/null || {
    echo -e "${RED}Failed to fetch deployment list.${NC}"
    exit 1
  }
}

# Get last successful deployment URL
get_last_good_deployment() {
  echo -e "${YELLOW}Finding last successful deployment...${NC}"

  vercel list \
    --token="$VERCEL_TOKEN" \
    --scope="$VERCEL_ORG_ID" 2>/dev/null | \
    grep -E "(ready|live)" | \
    head -2 | \
    tail -1 | \
    awk '{print $2}' || {
    echo -e "${RED}Could not find a successful deployment to rollback to.${NC}"
    exit 1
  }
}

# Rollback to a specific deployment
rollback_to() {
  local target="$1"
  echo -e "${YELLOW}Rolling back to: ${target}${NC}"
  echo ""

  if [ "$CONFIRM" != "true" ]; then
    echo -e "${RED}WARNING: Rollback will revert the production deployment.${NC}"
    echo -e "${RED}This action may cause brief downtime.${NC}"
    echo ""
    read -p "Are you sure you want to proceed? (y/N): " confirm
    if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
      echo -e "${YELLOW}Rollback cancelled.${NC}"
      exit 0
    fi
  fi

  echo -e "${CYAN}Executing rollback...${NC}"

  vercel deploy \
    --prod \
    --token="$VERCEL_TOKEN" \
    "$target" 2>&1 || {
    echo -e "${RED}Rollback failed.${NC}"
    exit 1
  }

  echo ""
  echo -e "${GREEN}✓ Rollback completed successfully${NC}"
  echo -e "${GREEN}  Rolled back to: ${target}${NC}"

  # Notify monitoring
  if [ -n "${SLACK_MONITORING_WEBHOOK_URL:-}" ]; then
    local message="{\"text\":\"Rollback executed: Production reverted to ${target}\"}"
    curl -s -X POST -H "Content-Type: application/json" \
      -d "$message" "$SLACK_MONITORING_WEBHOOK_URL" 2>/dev/null || true
  fi
}

# Main
main() {
  check_prereqs

  if [ "$LIST_MODE" = true ]; then
    list_deployments
    exit 0
  fi

  if [ "$LAST_GOOD" = true ]; then
    TARGET_URL=$(get_last_good_deployment)
    echo -e "${GREEN}Found last good deployment: ${TARGET_URL}${NC}"
  fi

  if [ -z "$TARGET_URL" ]; then
    echo -e "${YELLOW}No target specified. Here are the recent deployments:${NC}"
    echo ""
    list_deployments
    echo ""
    read -p "Enter deployment URL to rollback to: " TARGET_URL
  fi

  if [ -z "$TARGET_URL" ]; then
    echo -e "${RED}No target URL provided. Exiting.${NC}"
    exit 1
  fi

  rollback_to "$TARGET_URL"
}

main
