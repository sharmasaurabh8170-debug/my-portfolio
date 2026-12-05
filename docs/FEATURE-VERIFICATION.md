# Feature verification — December 2026

The latest portfolio archive was inspected and the following requested behaviors were checked against the source.

## Verified in source

- **Mobile menu closes after section selection:** each navigation link calls the shared `close()` handler.
- **Escape closes the mobile menu:** while the menu is open, a `keydown` listener handles `Escape`; the listener is removed when the menu closes or the component unmounts.
- **Custom 404 view and metadata:** non-home paths render the React 404 screen. The screen sets the document title to `404 — Page Not Found | Saurabh Sharma` and updates the description meta tag.
- **Local imports:** scanned relative JS/JSX/CSS imports; no missing local imports were found.

## Fix applied

- **Floating contact panel on small screens:** constrained its width to the viewport, included padding in its width calculation with `box-sizing: border-box`, constrained its height to the visible viewport, and enabled vertical scrolling for short screens. Added safe-area-aware offsets and narrower-phone button sizing.

## Verification limits

- These are source-level checks, not a real-device/browser interaction test. Test the menu and contact popup at 320px, 360px, 390px, tablet, and desktop widths before release.
- `npm ci` timed out in this environment. A production build was attempted but could not run because Vite was not installed (`vite: not found`). Run `npm ci` and `npm run build` on a network-enabled machine before deployment.
- No `.git` directory is included in the ZIP, so Git history cannot be inspected from this archive.
