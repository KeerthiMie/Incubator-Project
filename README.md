# IFN — Incubator Forum Network

A complete college incubator platform frontend inspired by `the-ifn.vercel.app`.

## 🎨 Colour Palette
- **White** `#FFFFFF` — backgrounds, cards
- **Blue** `#0B2D6E / #1A4BAE / #3B74D4` — primary brand, CTAs, nav
- **Red** `#D42B2B` — danger, failure status, accents
- **Green** `#1B8C4E` — success status (new feature)

## 📁 Project Structure

```
ifn-platform/
├── index.html    # Entry point
├── styles.css    # All styles (CSS variables, components, layouts)
├── app.js        # Full app logic, state, data, render functions
└── README.md     # This file
```

## ✅ All Features

### Authentication
- [x] College email login (validates .edu/.edu.in/.ac.in domains)
- [x] Password authentication (min 6 chars)
- [x] Sign-up with name, email, college, password
- [x] Forgot password flow (sends mock reset link)
- [x] Redirect to dashboard after successful login
- [x] Logout

### Post / Feed
- [x] Create idea posts with title, description, tags, status
- [x] Status colour coding:
  - 🟢 **Successful** → green left-border + green background tint
  - 🔴 **Failed** → red left-border + red background tint
  - 🔵 **Active** → blue left-border + blue background tint
- [x] Filter posts by status (All / Successful / Failed / Active)
- [x] Edit thread: edits appear as sub-thread under original content
- [x] Like, comment, share counts + like toggle
- [x] Trending topics sidebar widget
- [x] Upcoming events preview in sidebar

### Profiles
- [x] Profile hero with stats (posts, followers, following, points)
- [x] Status-coloured startup cards on profile
- [x] Edit profile (name, college, bio) in Settings
- [x] Explore Founders page with Follow button

### Calendar & Events
- [x] Interactive monthly calendar with navigation
- [x] Event types: Hackathons, Ideathons, Tech Workshops, Pitch Days
- [x] Colour-coded event dots on calendar days
- [x] Event cards grid with registration status
- [x] Register button per event

### Notifications
- [x] Unread/read notification states
- [x] Mark all as read
- [x] Notification badge in topbar + sidebar

### Leaderboard
- [x] Top 5 founders ranked by points
- [x] Gold / Silver / Bronze rank styling

### Navigation
- [x] Persistent sidebar with active page highlighting
- [x] Topbar with search, calendar, notifications, avatar
- [x] Page transitions

## 🚀 Running Locally

```bash
# Option 1: Just open
open index.html

# Option 2: Local server (recommended)
npx serve .
# or
python -m http.server 8080
```

## 🌐 Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Or drag and drop the folder at https://vercel.com/new

## 🛠 Tech Stack
- Vanilla HTML5 / CSS3 / JavaScript (ES2020)
- No build step required — works as static site
- Google Fonts: DM Sans + DM Serif Display
- Zero external JS dependencies

## 📌 Notes
- All data is seeded in `app.js` (`SEED_POSTS`, `SEED_EVENTS`, etc.)
- To connect a backend, replace the seed arrays with API calls
- Passwords are not stored (demo only); integrate with your auth backend
