# FlipClock web screenshots

The [freshness check](https://github.com/WenziLikes/VMNorth.com/actions/workflows/flipclock-screenshots.yml) runs daily at 10:37 UTC, on relevant pushes to main and on manual runs. It only reads public pages and never publishes images.

The [manifest](../.github/flipclock.json) identifies each PNG, route, section, dimensions and hashes. The check verifies the file list and PNG bytes, then opens six English pages in Chromium. It compares visible copy, links, selected styles and image contents, checks that both Pro galleries contain five images, and verifies versioned link previews on the help and legal pages. A coarse visual comparison catches layout changes while allowing minor font differences.

Desktop uses 1440 × 960 and mobile uses 390 × 844. The two Pro views capture the entire gallery. Floating chat and brief controls are hidden during capture so they do not cover the text. The date inside the example clock and the effective dates of policies belong to those pages.

## Refresh after a site release

Use macOS on Apple silicon and Node.js 22 to match the reference browser and font metrics. Run these commands from the repository root. Install browser tooling in a temporary directory.

```sh
qa="$(mktemp -d)"
npm install --prefix "$qa" --no-save --ignore-scripts playwright@1.58.2
"$qa/node_modules/.bin/playwright" install chromium --only-shell
export NODE_PATH="$qa/node_modules"
node .github/flipclock.cjs
```

Check any reported differences on the live page first. If they are intentional, run the following commands.

```sh
node .github/flipclock.cjs --refresh
node .github/flipclock.cjs
git diff --stat
```

Review the resulting images, update capture dates and captions in the README, and commit the PNGs together with the manifest. A timeout or an unavailable page warrants a retry before refreshing.
