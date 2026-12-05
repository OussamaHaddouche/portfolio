# Changelog

I'm building it in small steps: the base (theme, fonts), the header, the cards, the quick view page, the chat, then the job fit thing. after each step i run `/ponytail-review` and `/simplify` before committing

## Unreleased

### Step 1: foundation
- set up shadcn (radix), the components go in `ui/primitives/`
- all my design tokens are in `styles/theme.css`: colors for light and dark, fonts, radius, type sizes and the cursor blink. the dark theme only overrides the few colors that change, the rest points to them
- Space Grotesk for titles and Inter for text with next/font
- light/dark theme with next-themes, follows the system first then remembers the choice, no flash on load. the mobile browser bar follows the chosen theme too
- title, description, favicons, manifest and the link preview image are wired in the layout
- added a brand variant to the button

### Step 0: groundwork
- added my profile in `content/profile.json`, placeholders for now
- `content/profile.ts` validates it with zod and gives each project and role an id, it's server only so zod doesn't end up in the browser
- added my brand assets in `public/brand/`: favicon (ico + svg), apple touch icon, app icons (192, 512, maskable) with the manifest, the link preview image, and the logo (mark and lockup, light and dark)
- removed the create-next-app leftovers (default svgs, the next favicon and the starter page)
