# the SAMPLE studio — React + Vite

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in /dist
    npm run preview

## Structure
    index.html                 page shell + Google Fonts
    public/images/             YOUR PHOTOS (served as /images/...)
      home/01.jpg … 08.jpg
      about/01.jpg … 05.jpg
      projects/interior-1 … interior-6/   cover.jpg, 01.jpg, 02.jpg …
      objects/architect-1 … architect-5/  cover.jpg, 01.jpg, 02.jpg …
    src/data/content.js        ALL text, team, projects, objects, image names
    src/styles.css             all styling (theme colours: --bg, --fg, --g at the top)
    src/App.jsx                routing (hash), page transitions, layout shell
    src/components/            Header, Wordmark, Preloader, Cursor, ImageBox, Reveal, InfiniteColumn
    src/pages/                 Home, About, ListPage (Interior/Architect), ProjectDetail, Contact, Legal
    src/hooks/                 useHash (router), useMedia (breakpoints)

Missing images show a green placeholder, so the site works before photos are added.

## Add a project
In `src/data/content.js`, copy an entry in `projects` (Interior) or `objects` (Architect), give it a new
`s` (slug, e.g. `interior-7`), name `n`, `cover`, description `d` and `imgs`, then put its photos in
`public/images/projects/interior-7/` (or `objects/<slug>/`).

## Notes
- Routes use the URL hash (`#/about`, `#/projects/interior-1`) so it works on any static host.
- The contact form only shows a thank-you message; connect `onSubmit` in `src/pages/Contact.jsx` to a real service.
