#!/usr/bin/env bash
# scripts/fetch-projects.sh

set -euo pipefail

mkdir -p assets/generated

gh api --paginate "users/sofushl/repos?visibility=public&affiliation=owner&per_page=100" \
  | jq -s '
    add
    | map(select((.archived | not) and (.name | IN("sofushl", "dotfiles") | not)))
    | (map(.size) | max + 1 | log) as $max
    | map({
        name,
        description: (.description // ""),
        tags: (([.language] + .topics) | map(select(. != null) | ascii_downcase) | unique),
        buttons: [{text: "GitHub", href: .html_url}],
        rank: (
          (pow(0.5; (now - (.pushed_at | fromdateiso8601)) / 86400 / 365)) as $recent
          | ((.size + 1 | log) / $max) as $size
          | 100 * (0.6 * $recent + 0.4 * $size) | round
        )
      })
  ' > assets/generated/projects.json
