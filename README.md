# Oussama Haddouche's portfolio

This is my portfolio website, i decided to build it with nextjs, ill go with ssg since its mostyl static content, i plan on using a small api to handle ai prompts while keeping it centered on questions about my career and skills

I decide to structure it like a ai chat app, where basically the user will prompt to ask questions about me, if they are in a hurry, they can see a simple version of my profile

The home page is the chat, you ask something and the answer comes with my projects, my experience or my skills depending on the question. recruiters can also paste a job description and see how well i fit. the quick version is its own page so google can read it, and the cv and contact are always in the header

For now i'm only doing the ui, the answers come from a fake api until i plug a real model

## Setup

I need to think of a good color palette, and setup my design tokens for typography, spacings, shadows etc..

I need to think of my component structure and 

I went with neutral greys and an indigo accent, light and dark theme, Space Grotesk for titles and Inter for text. all the tokens are in `styles/theme.css` so i don't have colors all over the place. my cv content lives in `content/profile.json`, both the chat and the quick view read from it

## Libs: 
- shadcn: great lib to have ready to use accessible and good looking ui elements
- generative-loaders: i like this, i migh use some of their components to have cool looking loading ui
- ai elements + ai sdk: chat components on top of shadcn, and the streaming part, so switching to a real model later is easy
- next-themes, zod, lucide for the theme, validating my profile and icons

Progress is tracked in the [changelog](CHANGELOG.md)

## Other ressources

- https://toggles.dev/: great theme toggle buttons
