# My video editing portfolio

Plain HTML, CSS and JavaScript. No installs of frameworks, no build step, no backend.

## Folder structure
    my-portfolio/
    ├── index.html      the page: all text and sections
    ├── css/style.css   colors, fonts, layout, animations, phone/tablet rules
    ├── js/config.js    YOUR VIDEO LINKS and project names
    ├── js/main.js      video players, scroll effects, slider
    └── README.md       this guide

## 1. Set up VS Code
1. Install VS Code from https://code.visualstudio.com
2. Install Git from https://git-scm.com/downloads (keep the default options).
3. Unzip the project somewhere easy, such as Documents.
4. In VS Code: File > Open Folder > choose `my-portfolio` (the folder that holds index.html).
5. Click the Extensions icon on the left, search **Live Server** (by Ritwick Dey), Install.

## 2. Run it on your computer
1. Right-click `index.html` > **Open with Live Server**. Your browser opens the site.
2. Edit a file, press Ctrl+S (Cmd+S on Mac), and the page refreshes.
3. Do not open index.html by double-clicking: YouTube players often fail that way.

## 3. Put it on GitHub
1. Create a free account at https://github.com
2. In VS Code, click the **Source Control** icon on the left.
3. Click **Publish to GitHub**, allow the sign-in, choose a public or private repository named `my-portfolio`, keep all files ticked.
4. If Git asks who you are, open Terminal > New Terminal and run (with your details), then retry:

        git config --global user.name "Your Name"
        git config --global user.email "you@example.com"

## 4. Deploy to Vercel
1. Go to https://vercel.com and choose Sign up > Hobby > Continue with GitHub.
2. Click Add New > Project, then Import next to `my-portfolio`.
3. Framework Preset: **Other**. Leave build settings empty. Click **Deploy**.
4. You get an address ending in `.vercel.app`. You can change the name in the project's Settings > Domains.

Note: Vercel's free Hobby plan is for non-commercial personal use only. A site that offers paid editing is likely to count as commercial. See https://vercel.com/docs/limits/fair-use-guidelines

## 5. Publish later changes
Edit, save, open Source Control, type a short message, click **Commit**, then **Sync Changes**. Vercel updates the site by itself.

## 6. Add your videos
Open `js/config.js` and paste links between the quotes:

    const SHOWREEL = "https://youtu.be/YOUR_VIDEO_ID";
    { title: "Wedding film", type: "Event", url: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID" },

In YouTube, set each video to Public or Unlisted (Private will not play) and leave "Allow embedding" on.

## 7. Common changes
- **Name and text:** in `index.html`, search (Ctrl+F) for `Your Name` and replace each one. Edit any words between tags.
- **Email and social links:** the CONTACT section of `index.html`.
- **Colors and fonts:** section 1 at the top of `css/style.css`. The header background is in section 3.
- **Add or remove a project:** copy or delete one line in `PROJECTS` in `js/config.js`.
- **Color slider images:** make an `images` folder, add your frame, and set both `src` values to `images/frame.jpg`. To compare a real raw and graded pair, use one file for each and delete the two `filter` rules (.after and .before), keeping clip-path.
- **Remove a section:** delete from its `<section` line to the matching `</section>`, and its menu link.
- **Animation speed:** change `30s` (skills strip) or `.7s` (fade-in) in `style.css`.

## If something breaks
- No styling: check the `css` and `js` folder names are unchanged and lowercase.
- Videos say "coming soon": the link is empty or not a YouTube video link.
- To undo an edit: Ctrl+Z, or in Source Control click the undo arrow beside the file.
