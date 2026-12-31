my-portfolio/
├── index.html          → content of the page
├── style.css           → design, layout, animations
├── script.js           → interactions
└── image/
    ├── morn.jpg        → your portrait (used)
    └── morn.jpg.png    → not used by the page

https://github.com/langmorn553-art/my-portfolio/tree/main
    
    How it works, step by step
The browser reads index.html. The <head> sets the title and mobile scaling and links style.css. script.js uses defer, so it runs after the HTML is ready.
HTML builds the content. Each part is a <section> with an id such as about or skills, and the menu links jump to those ids.
CSS sets the colours. Variables like --accent and --ink are defined once, and night mode changes many of them.
CSS builds the layout. Grid and Flexbox arrange the cards, and below 768px the columns stack into one for phones.
CSS draws the scene. The sun, moon, clouds and stars are made with code, not images.
JavaScript picks the theme. It uses your saved choice; if there is none, it shows night from 6 pm to 5 am and day otherwise.
JavaScript adds interactions. It shows a live clock, highlights the current menu item, fades sections in as you scroll and shows the back-to-top button
