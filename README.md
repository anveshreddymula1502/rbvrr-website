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

Colours are in `css/style.css` (`--blue` and `--gold`, taken from the school logo).

## Before going live: [TO CONFIRM]

Text the school still has to check is shown on the page with a yellow **[TO CONFIRM]** label
(class `confirm`). Search the HTML for `class="confirm"`, replace the text, and remove the
class. Nothing should be left with that class when the site goes live.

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
