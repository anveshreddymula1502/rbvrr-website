# R.B.V.R.R. High School website

New website for Raja Bahadur Venkata Rama Reddy High School, Mubarak Nagar, Nizamabad,
replacing the old PHP site at https://rbvrrsocietynizamabad.com/.

Plain HTML, CSS and a few lines of JavaScript. No build step and no server code: open
`index.html` in a browser to view it, and upload the whole folder (except `originals/`) to
any web host.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | History, milestones, vision, aims, principal's message, donor blocks |
| `society.html` | Society members and the four committees |
| `academics.html` | Pre-primary, primary, high school, activities, timings |
| `facilities.html` | Library, labs, smart classes, transport, hostels |
| `admissions.html` | How to apply, documents |
| `gallery.html` | Photos |
| `contact.html` | Address, phone, email, office hours, map |

Every page repeats the same header (logo, menu) and footer. When you change one, change it
on all eight pages.

Design: "heritage" style, with ivory background, deep navy text and gold only for fine lines
and accents. Colours are at the top of `css/style.css`. Fonts are Cormorant Garamond
(headings), Source Serif 4 (text), Cinzel (numbers and the motto) and Inter (small labels and buttons), all under the SIL Open Font License, stored in `fonts/` so the
site does not depend on Google. Photos were given one warm colour grade so they match.

View it through a web server, not by double-clicking the file (browsers block fonts from
`file://`). From this folder: `python -m http.server 8765`, then open http://127.0.0.1:8765.

## Updating the numbers each year

All numbers that change over time live in one file, `js/school-data.js`:

```js
window.SCHOOL = {
  founded: 1981,
  students: 1285,
  staff: 113,
  hostelStudents: 294,
  hostelTutors: 12,
  aalambanaResidents: 41
};
```

Change the values (plain numbers, no commas), commit and push. Every page updates:
the home page figures and timeline, About, Academics, Facilities and Society. "Four decades"
is worked out from `founded` and the current year, so it becomes "five decades" by itself.

In the HTML these numbers are marked with `data-school="..."`. The number written inside
that tag is only a fallback for visitors without JavaScript; it does not need updating.
To show a new yearly number somewhere, add it to `school-data.js` and wrap the number in the
page with `<span data-school="name">value</span>`.

## Before going live: [TO CONFIRM]

Text the school still has to check has the class `confirm`. It is hidden on the normal site;
add `?review` to the address (e.g. `index.html?review`) to see it highlighted with a yellow
**[TO CONFIRM]** label. Search the HTML for `class="confirm"`, replace the text, and remove
the class. Nothing should be left with that class when the site goes live.

- **Phone number:** the old site shows both 08462-237683 and +91 90630 73462. Which one should
  parents call? (It appears in the top bar, footer, admissions and contact pages.)
- **Campus size:** the old site says both 7 acres and 9 acres.
- **Principal:** name, photo and a short message.
- **Vision statement** of the school.
- **School timings** and **office hours.**
- **Society members:** the list is for 2021–2023; send the current list.
- **Aalambana:** number of residents (41 on the old site).
- **Admissions:** steps, classes open, admission dates and documents needed.
- **Facilities:** library books, computers, smart classrooms, bus routes and fees.
- **News:** recent news and events for the home page.
- **Photos:** the photos are taken from the old site. Recent photos of the campus, classes,
  labs, buses, hostels and events, with captions, would make the site much better.
- **Parent login:** the footer still links to the MySkool parent login. Keep it, or link to
  the RBVRR app instead?

## Fixed from the old site

- Template leftovers from other schools ("SACRED HEART HIGH SCHOOL", "ST.PIUS X HIGH SCHOOL").
- 15 empty "Information" pages, merged into eight full pages.
- Dead "Know More" and video links, broken images, the free visitor counter.
- Copyright stuck at 2020 (now shows the current year).
- Email link with a stray full stop.
- Typos ("Committes", "Bolck", "Mubharak nagar").
- Photos of 2–16 MB each, resized for fast loading on phones.
- Works on phones, with a menu button on small screens.

## Photos

`images/` holds the resized photos used by the pages. `originals/` holds the full-size
files downloaded from the old site. It is not part of the website and is not committed to git.
