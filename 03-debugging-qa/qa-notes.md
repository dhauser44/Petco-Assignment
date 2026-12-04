# Exercise 3 — Troubleshooting and QA

## Issues identified and changes made

Image had improper height and width { width: 800px; height: 300px; }

Call to Action and Button were not vertically aligned in a column.

Moved Call to Action and Link to left column, hero image to right. Adjusted hero image height and width.

Added blue background to call to action column, made text white, updated styling for link to be similar to Exercise 1.

The fixed 1200px width could cause horizontal scrolling, and the global img rule could distort images elsewhere on the page. The responsive grid and .promo__image rule address those issues.

Added in media query at 600px, imported mobile-hero image.

## Assumptions

Initial assumption was to style this page similar to the hero section in Exercise 1. The columns, the spacing, and the colors were all similar. Biggest assumption was changing the Shop Now link to be a button, that styling just looks better in my opinion.

## Pre-publish QA plan

Check the layout in staging. Preview the promo inside the full e-commerce page. Check mobile, tablet, and desktop widths. Verify that the text sits to the left of the image on desktop, stacks above it on mobile, and fits without horizontal scrolling.
Verify image loading. Use the browser’s Network panel to confirm hero-mobile.jpg loads below 600px and hero.jpg loads at 600px and wider. Check that both display without distortion or visible layout shifts.
Test “Shop Now.” Verify that the CTA opens the intended destination using a mouse, touch, and keyboard. Check that it receives a visible focus indicator and that its label and contrast are clear.
Check surrounding content. Compare the staging page before and after adding the promo. Verify that nearby images, buttons, headings, and spacing keep their expected appearance and behavior.
Run a final smoke test. Run npm run build, then preview the production build and repeat the layout, image, and CTA checks. Record any failures and retest after fixing them.