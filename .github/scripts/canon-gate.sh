#!/usr/bin/env bash
# Optional grep firewall for legacy / banned terms in repo content.
#   1. Firewall terms — AFC / ALB / LacMusa / Fiat Anchor / Crypto Anchor / ...
#   2. Vocabulary — reward / incentive / stimulus
set -uo pipefail

EXCLUDES=(
  --exclude-dir=.git
  --exclude-dir=.github
  --exclude-dir=node_modules
  --exclude-dir=migration
  --exclude-dir=dist
  --exclude-dir=coverage
  --exclude-dir=sessions
  --exclude-dir=.grok
  --exclude=package-lock.json
  --exclude=yarn.lock
  --exclude=pnpm-lock.yaml
  '--exclude=*.lock'
  '--exclude=*.map'
  # Questionnaire may cite historical external URLs; guards live under .github
  --exclude=COMPONENT_CLARIFICATIONS.md
  --exclude=MIGRATION_GATE.md
  --exclude=AST-CORE-CANON.md
  --exclude=rules.md
  --exclude=AST_RULES.yaml
  --exclude-dir=rules
)

# Settlement Simulator (portal edge, illustrative model) names LacMusa and the
# anchors to show the AFC process. Product-owner ruling 2026-12-01: the FIREWALL
# (names only) does not apply to these exact paths. The vocabulary gate still
# scans them, and same-named files anywhere else are still checked.
# Product-owner ruling 2026-12-16: the TECHNOlogic page (EN + KA) and its spec carry
# the owner-provided texts that name LacMusa and the anchors to explain the AFC
# process. The name firewall does not apply to those exact paths; the vocabulary
# gate still scans them.
FIREWALL_ALLOW='^\./(docs/portal/SETTLEMENT-SIMULATOR\.md|docs/portal/simulator-source/[^:]*|portal/frontend/public/embed/settlement-simulator\.html|docs/portal/TECHNOLOGIC-LAB\.md|portal/frontend/public/technologic\.html|portal/frontend/public/technologic\.ka\.html):'

# Case-sensitive: "ALB" matches only the literal epoch acronym, never words like "totalBurned".
# AFC ("Aros Financial Core") is cleared per product-owner ruling 2026-09-22
# (see docs/AST-CORE-CANON.md §XIV): AFC is the process of executing the Aros
# API Contract (AST <-> Anchors) — not a custodial entity, not a claim on
# AST's reserve. It is intentionally NOT in this firewall. The remaining
# terms (ALB / LacMusa / Fiat|Crypto Anchor / Aros Logic Bridge / Illumination
# Banking) are still forbidden — they name the rejected custodial/bridge
# concepts, unaffected by this ruling.
FIREWALL='LacMusa|Fiat Anchor|Crypto Anchor|Aros Logic Bridge|Illumination Banking|\bALB\b'
VOCAB='reward|incentive|stimulus'

fail=0

fw="$(grep -RInE "$FIREWALL" . "${EXCLUDES[@]}" 2>/dev/null | grep -vE "$FIREWALL_ALLOW" || true)"
if [ -n "$fw" ]; then
  echo "::error::Firewall breach — the AST canon forbids ALB / LacMusa / Anchor / bridge references. The reserve is AST's own."
  echo "$fw"
  fail=1
else
  echo "Firewall gate: clean (no ALB / LacMusa / Anchor / bridge)."
fi

vb="$(grep -RIniE "$VOCAB" . "${EXCLUDES[@]}" 2>/dev/null || true)"
if [ -n "$vb" ]; then
  echo "::error::Forbidden vocabulary — AST has only payment for confirmed work; no reward / incentive / stimulus."
  echo "$vb"
  fail=1
else
  echo "Vocabulary gate: clean (no reward / incentive / stimulus)."
fi

if [ "$fail" -ne 0 ]; then
  echo ""
  echo "Canon gate FAILED. See CANON.md (AST Core Canon — hard prohibitions §X, invariants I1–I9)."
fi
exit "$fail"
