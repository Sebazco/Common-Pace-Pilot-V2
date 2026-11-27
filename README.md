# Common Pace Pilot

A clickable prototype of Common Pace, an endurance sponsorship marketplace, set up for usability testing.
Testers open the start page, pick a side (athlete or business), and work through short tasks on a phone or a computer.

**This is a prototype.** There is no backend. What a tester enters at sign-up and in the profile builder is saved only in their own browser (localStorage), so their Season and profile pages show it and they can come back later. Nothing is sent anywhere, other athletes and businesses are sample data, and no email or payment is real. **Start over** on the tasks page clears it.

## Put it online with GitHub Pages

1. Create a new repository on GitHub (for example `common-pace-pilot`).
2. Upload everything in this folder to the root of the repository, including the hidden `.nojekyll` file.
   - In the browser: **Add file → Upload files**, drag the files in, then **Commit changes**.
   - Or from a terminal:
     ```
     git init
     git add .
     git commit -m "Common Pace pilot"
     git branch -M main
     git remote add origin https://github.com/<your-account>/common-pace-pilot.git
     git push -u origin main
     ```
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
4. After a minute or two, the page shows your site address, usually `https://<your-account>.github.io/common-pace-pilot/`. Send that link to testers.

Testers don't need an account. Anyone with the link can open it, so share it only with people you want testing.
GitHub Pages sites are public even when the repository is private (unless you're on GitHub Enterprise Cloud).

## Collect feedback

Open `index.html` and find this line near the top of the script:

```js
const FEEDBACK_URL = '';
```

Paste a link to a feedback form between the quotes (Google Forms, Typeform, Tally or similar) and commit the change.
Each task then gets a **Send feedback** button, and tapping **I got stuck** opens the form.
With the line left empty, testers are asked to tell whoever invited them.

The **It worked / I got stuck** ticks are kept only in each tester's own browser. Use the form to see results.

## Sample athletes and campaigns

`data.js` holds 5 sample athletes and 5 sample campaigns that every screen uses. Edit that file to change names, goals, offers or photos.
Names in [brackets] are placeholders, not real people or businesses.
Deals a tester makes (accepting a campaign, or a business signing an athlete) are saved in their browser under `cpDeals`.

### Photo credits

Photos are free [Unsplash](https://unsplash.com/license) photos, loaded from images.unsplash.com when the page opens.
If one fails to load, a plain green panel shows instead. Chosen so faces aren't clearly visible, since each sits next to a made-up profile.

| Used for | Photo |
| --- | --- |
| [Maya R.] | https://unsplash.com/photos/person-running-on-top-on-hill-during-daytime-CVvFVQ_-oUg |
| [Dee K.] | https://unsplash.com/photos/man-running-on-road-near-grass-field-mQVWb7kUoOE |
| [Sam O.] | https://unsplash.com/photos/runners-in-a-race-with-motion-blur-OpDIYfAb4WQ |
| [Ana P.] | https://unsplash.com/photos/silhouette-of-three-women-running-on-grey-concrete-road-oGv9xIl7DkY |
| [Jo T.] | https://unsplash.com/photos/woman-running-on-rocky-trail-I1EWTM5mFEM |
| [Local running store] | https://unsplash.com/photos/people-running-on-gray-asphalt-road-during-daytime-Y0woUmyxGrw |
| [Recovery studio] | https://unsplash.com/photos/person-massaging-the-back-of-a-woman-hBLf2nvp-Yc |
| [Sports nutrition company] | https://unsplash.com/photos/grayscale-photo-of-men-running-on-marathon-wQNHTxEhIr8 |
| [Neighborhood coffee shop] | https://unsplash.com/photos/three-person-holding-beverage-cups-6VhPY27jdps |
| [Trail shoe company] | https://unsplash.com/photos/man-running-on-the-mountain-GYr9A2CPMhY |

## What's in the folder

| File | What it is |
| --- | --- |
| `index.html` | Start page with the tester tasks |
| `App*.dc.html` | Phone app screens (shown in a phone-sized frame on computers) |
| other `*.dc.html` | Website screens |
| `TopNav.dc.html`, `AppTabs.dc.html` | Shared navigation used by the screens |
| `data.js` | The 5 sample athletes and 5 sample campaigns, and the deal helper |
| `support.js` | Runtime that renders the screens; loads React from cdn.jsdelivr.net |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

Every screen has a **Test tasks** button that returns to the start page.

## Try it on your computer first

The screens need to be served over HTTP; opening `index.html` straight from the folder won't load them. From this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
