# Product screenshots

[VM Life overview](../screenshots/vm-life-product.png) · [VM Life builds](../screenshots/life-builds.png) · [VM One release](../screenshots/one-release.png) · [FlipClock widgets](../screenshots/widget-gallery.png)

The January 2 gallery includes 24 verified captures from [GitHub Actions](https://github.com/WenziLikes/VMNorth.com/actions/runs/53346325528). The [app catalog](https://vmnorth.com/apps) and each app overview now link to the corresponding GitHub documentation. Ten additional public captures show the VM Life and VM One overviews and the three new sections at desktop and phone widths. These additional images are reviewed separately from the daily manifest.

The checks include four Free and Pro theme captures on each FlipClock page, the versioned video and poster URLs, and the two VM One 0.1.83 (153) studio screens.

The [freshness check](https://github.com/WenziLikes/VMNorth.com/actions/workflows/flipclock-screenshots.yml) runs daily at 10:37 UTC, on relevant pushes to main and on manual runs. It only reads public pages and never publishes images.

The [manifest](../.github/flipclock.json) identifies each PNG, route, section, dimensions and hashes. The check verifies the file list and PNG bytes, then opens seven English pages in Chromium. It compares visible copy, links, selected styles and image contents, checks that both Pro galleries contain five images, and verifies versioned link previews on the help and legal pages. A coarse visual comparison catches layout changes while allowing minor font differences.

Desktop uses 1440 × 960 and mobile uses 390 × 844. The two Pro views capture the entire gallery. Floating chat and brief controls are hidden during capture so they do not cover the text. The date inside the example clock and the effective dates of policies belong to those pages.

## Interactive Mac gallery

The [tab check](../.github/flipclock.tabs.cjs) opens Clock, Schedule, Background · Pro and Clock again. It tests VMNorth in English, French, Spanish and Russian and the portfolio in English at 390 and 1440 pixels. It verifies the preview and store labels, selected button, full-size link, dimensions, alternate text and SHA-256 digest against the [reviewed files](../.github/flipclock.tabs.json) and the [FlipClock repository](https://github.com/WenziLikes/FlipClock#mac-140-gallery).

If the portfolio returns HTTP 403 to a GitHub runner, the log identifies the fallback. The check requires successful Cloudflare Pages deployment and Playwright production tests for the same main commit. It also checks all three images in that commit against their hashes and the tested button assignments. This does not verify the live portfolio DOM during a 403. Run the tab check locally to exercise both public sites directly. All other failures remain errors.

The screenshots use the 1.4.0 development interface with a fixed time, simulated macOS capabilities and test Pro access. When the gallery changes, publish the three reviewed images from the shared portfolio source and refresh the three digests and file names together. Replacing the page captures alone leaves this check unchanged.

## Refresh after a site release

Start [Prepare FlipClock screenshots for review](https://github.com/WenziLikes/VMNorth.com/actions/workflows/flipclock-capture.yml) on main. It captures the same public pages twice on Ubuntu 24.04 using Playwright 1.58.2 and Chromium. The second run checks the first. The workflow stores the gallery for three days and has read-only repository access.

Download the `flipclock-gallery` artifact. Review the PNGs against the public pages, especially the release version, gallery and mobile headings. Copy the reviewed files from `screenshots/` to the corresponding folder here and place `flipclock.json` in `.github/`. Update the capture dates and captions in the README. Commit the screenshots and manifest together. The daily workflow also runs on that push.

## Local verification

For matching font metrics, use the same Ubuntu runner image and Node.js 22 as the workflow. Other operating systems can produce different line breaks. Run from the repository root.

```sh
qa="$(mktemp -d)"
npm install --prefix "$qa" --no-save --ignore-scripts playwright@1.58.2
"$qa/node_modules/.bin/playwright" install --with-deps chromium --only-shell
export NODE_PATH="$qa/node_modules"
node .github/flipclock.cjs
node .github/flipclock.tabs.cjs
```

If a page is unavailable, retry before refreshing. To regenerate the captures in a clean checkout, add `--refresh` and review the result before committing.
