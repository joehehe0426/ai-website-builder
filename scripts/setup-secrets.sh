#!/usr/bin/env bash
# ============================================
# GitHub Secrets Setup Script
# ============================================
# This script sets up all required GitHub Secrets
# for the AI Website Builder CI/CD pipelines.
#
# Prerequisites:
#   - gh CLI installed and authenticated
#   - jq installed (optional, for validation)
#
# Usage:
#   chmod +x scripts/setup-secrets.sh
#   ./scripts/setup-secrets.sh
#
# Secrets can either be passed via environment variables
# (prefixed with GITHUB_SECRET_) or you will be prompted.
#
# Example:
#   GITHUB_SECRET_ANTHROPIC_API_KEY=sk-ant-xxx ./scripts/setup-secrets.sh
# ============================================

set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Get the repository
REPO=$(gh repo view --json nameWithOwner -q .nameWithOwner 2>/dev/null || true)
if [ -z "$REPO" ]; then
  # Try to detect from git remote
  REPO=$(git config --get remote.origin.url 2>/dev/null | sed -n 's/.*github.com[:\/]\(.*\)\.git/\1/p' || true)
fi

if [ -z "$REPO" ]; then
  echo -e "${RED}Error: Could not detect GitHub repository.${NC}"
  echo "Please run this from within a git repository with a GitHub remote, or set REPO manually:"
  echo "  REPO=owner/repo ./scripts/setup-secrets.sh"
  exit 1
fi

echo -e "${GREEN}Setting up secrets for repository: ${REPO}${NC}"
echo ""

# Function to get a secret value
get_secret() {
  local name="$1"
  local env_var="GITHUB_SECRET_${name}"
  local prompt="$2"
  local is_optional="${3:-false}"
  local default="${4:-}"

  # Check if the env var is provided
  if [ -n "${!env_var:-}" ]; then
    echo "${!env_var}"
    return 0
  fi

  # If optional and no default, return empty
  if [ "$is_optional" = "true" ] && [ -z "$default" ]; then
    echo ""
    return 0
  fi

  # If optional with default, use default
  if [ "$is_optional" = "true" ] && [ -n "$default" ]; then
    echo "$default"
    return 0
  fi

  # Prompt the user
  read -s -p "$prompt: " value
  echo ""
  if [ -z "$value" ]; then
    echo -e "${YELLOW}Warning: Empty value for ${name}${NC}"
  fi
  echo "$value"
}

# Function to set a GitHub secret
set_secret() {
  local name="$1"
  local value="$2"
  if [ -z "$value" ]; then
    echo -e "${YELLOW}  ⚠ Skipping ${name} (empty value)${NC}"
    return 0
  fi
  echo "$value" | gh secret set "$name" --repo "$REPO" 2>/dev/null
  echo -e "${GREEN}  ✓ ${name} set${NC}"
}

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Required Secrets"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

set_secret "ANTHROPIC_API_KEY" "$(get_secret "ANTHROPIC_API_KEY" "Enter Anthropic API Key (sk-ant-...)")"
set_secret "OPENAI_API_KEY" "$(get_secret "OPENAI_API_KEY" "Enter OpenAI API Key (sk-...)")"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Supabase Secrets"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

set_secret "NEXT_PUBLIC_SUPABASE_URL" "$(get_secret "NEXT_PUBLIC_SUPABASE_URL" "Enter Supabase Project URL")"
set_secret "NEXT_PUBLIC_SUPABASE_ANON_KEY" "$(get_secret "NEXT_PUBLIC_SUPABASE_ANON_KEY" "Enter Supabase Anon Key")"
set_secret "SUPABASE_SERVICE_ROLE_KEY" "$(get_secret "SUPABASE_SERVICE_ROLE_KEY" "Enter Supabase Service Role Key")"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  NextAuth Secrets"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

set_secret "NEXTAUTH_SECRET" "$(get_secret "NEXTAUTH_SECRET" "Enter NextAuth Secret (random string)")"
set_secret "GOOGLE_CLIENT_ID" "$(get_secret "GOOGLE_CLIENT_ID" "Enter Google OAuth Client ID" "true")"
set_secret "GOOGLE_CLIENT_SECRET" "$(get_secret "GOOGLE_CLIENT_SECRET" "Enter Google OAuth Client Secret" "true")"
set_secret "GITHUB_CLIENT_ID" "$(get_secret "GITHUB_CLIENT_ID" "Enter GitHub OAuth Client ID" "true")"
set_secret "GITHUB_CLIENT_SECRET" "$(get_secret "GITHUB_CLIENT_SECRET" "Enter GitHub OAuth Client Secret" "true")"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Vercel Deployment Secrets"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

set_secret "VERCEL_TOKEN" "$(get_secret "VERCEL_TOKEN" "Enter Vercel Token" "true")"
set_secret "VERCEL_ORG_ID" "$(get_secret "VERCEL_ORG_ID" "Enter Vercel Org ID" "true")"
set_secret "VERCEL_PROJECT_ID" "$(get_secret "VERCEL_PROJECT_ID" "Enter Vercel Project ID" "true")"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Monitoring Secrets"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

set_secret "SLACK_MONITORING_WEBHOOK_URL" "$(get_secret "SLACK_MONITORING_WEBHOOK_URL" "Enter Slack Webhook URL (optional)" "true")"
set_secret "SENTRY_AUTH_TOKEN" "$(get_secret "SENTRY_AUTH_TOKEN" "Enter Sentry Auth Token (optional)" "true")"
set_secret "SENTRY_ORG" "$(get_secret "SENTRY_ORG" "Enter Sentry Org (optional)" "true")"
set_secret "SENTRY_PROJECT" "$(get_secret "SENTRY_PROJECT" "Enter Sentry Project (optional)" "true")"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}  All secrets configured for ${REPO}${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Verify with: gh secret list --repo ${REPO}"
