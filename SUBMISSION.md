# Candidate submission

## Running or viewing each exercise

Used VSCode to run locally, microsoft edge for browser.

## Technical decisions and assumptions

Exercise 1.
Began with the top hero section, organizing the heading into the left column, blue background, and button while placing the image in the right column. Button needed the most styling, worked on the radius, transparent background, etc.

Next was the categories section, created four identical columns, each with its own image, heading, and "shop now" hyperlink. "shop now" was not viewable in mobile I decided the image should also include the product links. This allows for easier navigation.

Overall I wanted to go with 600px as a key viewport width so that all of the category images would align properly in 2 columns and 2 rows. For all links I referenced live petco.com product pages.

Lastly because there was a mobile version of the hero image I wanted to incorporate this below 600px width, went with <picture> to optimize.

Exercise 2.

Beginning with having /tiles.json made this a lot less tedious, I do these kinds of components every single day with Contentful so this was the easiest exercise. The key was organizing all of the strings.

Exercise 3.

My initial assumption was to correct this page to look similar to the hero section in Exercise 1. I placed the call to action as well as the link in the left column, added the blue background, and placed the image in the right column.

I thought about leaving cta styling as:  .cta { color: #aaa; background: #fff; cursor: pointer; }
  .cta:focus { outline: none; }
But the styling I did for that button in Exercise 1 looks much better and improves the overall look of the page. I allowed for the image to flex below the call to action in this example.

## Component usage and potential CMS integration

CategoryTile is exported from 02-react-typescript/src/App.tsx. It accepts title, image, alt, and href as required props and description as an optional prop. The app renders one tile per entry in tiles.json. To add, remove, or reorder tiles, edit that file.

A CMS could replace tiles.json as the content source. Each CMS entry would provide the same fields, so editors could manage the tiles in the CMS without changing the React component.

## Limitations and unfinished work

Little to no limitations, Navy Blue color is not an exact replica and Arial is not my favorite font.

## External resources and AI-assisted tools used

Used Codex extension within VS Code
