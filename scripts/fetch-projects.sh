#!/usr/bin/env bash
# scripts/fetch-projects.sh

set -euo pipefail

cd "$(dirname "$0")/.."

config="scripts/sources.json"
out="assets/generated/projects.json"
mkdir -p "$(dirname "$out")"

fetch_source() {
    local kind="$1" name="$2"
    case "$kind" in
        user) gh api --paginate "users/$name/repos?type=owner&per_page=100" ;;
        org) gh api --paginate "orgs/$name/repos?type=public&per_page=100" ;;
        *)
            echo "unknown source kind: $kind" >&2
            return 1
            ;;
    esac | jq -c 'if type == "array" then .[] else . end'
}

mapfile -t sources < <(jq -r '.sources[] | "\(.kind) \(.name)"' "$config")
mapfile -t includes < <(jq -r '.include[]?' "$config")

{
    for entry in "${sources[@]}"; do
        read -r kind name <<<"$entry"
        fetch_source "$kind" "$name"
    done
    for full in "${includes[@]}"; do
        gh api "repos/$full" | jq -c .
    done
} | jq -s --slurpfile cfg "$config" '
    ($cfg[0].exclude // []) as $exclude
    | ($cfg[0].skip_archived // true) as $skipArchived
    | unique_by(.full_name)
    | map(select(($skipArchived and .archived) | not))
    | map(select((.full_name as $f | $exclude | index($f)) | not))
    | (map(.size) | max | (. + 1 | log) | if . == 0 then 1 else . end) as $max
    | map({
        name,
        description: (.description // ""),
        tags: (([.language] + (.topics // [])) | map(select(. != null) | ascii_downcase) | unique),
        buttons: (
            [{text: "GitHub", href: .html_url}]
            + (if (.homepage // "") != ""
               then [{text: "Website", href: (.homepage | if test("^https?://") then . else "https://" + . end)}]
               else [] end)
        ),
        rank: (
          (pow(0.5; (now - (.pushed_at | fromdateiso8601)) / 86400 / 365)) as $recent
          | ((.size + 1 | log) / $max) as $size
          | 100 * (0.5 * $recent + 0.5 * $size) | round
        )
      })
' > "$out"
