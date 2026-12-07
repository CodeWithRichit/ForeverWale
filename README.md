# ForeverWale — React version

The ForeverWale matrimonial website, rebuilt with **React** (Vite + React Router).
It looks exactly like the HTML version (same CSS), and every button still works.
There is no backend: accounts, profiles, interests and messages are saved in the browser (localStorage).

## Run it

You need [Node.js](https://nodejs.org) (version 18 or newer) installed once.

```bash
npm install        # downloads React and the tools (only the first time)
npm run dev        # starts the site, open the address it prints (http://localhost:5173)
```

Other commands

```bash
npm run build      # makes the final website in the "dist" folder
npm run preview    # shows the built "dist" website locally
```

To put the website online, upload the contents of the `dist` folder to any static host
(Netlify, GitHub Pages, Vercel ...). Page addresses look like `index.html#/find-matches`.

## Folder guide

```
index.html                 page shell: fonts + the <div id="root"> where React draws the site
src/
  main.jsx                 starts React, adds the router and the shared "providers"
  App.jsx                  the list of pages (routes)
  pages/                   one file per page
    Home.jsx  FindMatches.jsx  PostDetails.jsx  About.jsx
    Contact.jsx  SignIn.jsx  SignUp.jsx  Loading.jsx
  components/              pieces reused by the pages
    Navbar.jsx  Footer.jsx  Layout.jsx  PageHero.jsx  Alert.jsx
    PasswordField.jsx  ProfileCard.jsx  ProfileModal.jsx  UploadBox.jsx
    SectionHead.jsx  Stories.jsx  CtaBand.jsx
  context/                 data shared by the whole site
    ThemeContext.jsx       light / dark theme
    AuthContext.jsx        accounts, login, logout, "sign in first" check
    ToastContext.jsx       the small pop-up messages
  lib/                     plain helper functions (validation, storage, small hooks)
  data/                    the sample profiles and the "Post Your Details" form description
  styles/                  global.css (same styling as before) and loading.css
```

## How the old JavaScript became React

| Old `assets/app.js`                | React version                                        |
| ---------------------------------- | ---------------------------------------------------- |
| `initTheme()`                      | `ThemeContext.jsx` (`useTheme`)                      |
| `initNavigation()`                 | `Navbar.jsx` (`useState` for the open menu, `NavLink` for the active page) |
| login system (`logIn`, `requireLogin` ...) | `AuthContext.jsx` (`useAuth`)                |
| `initSignUp()` / `initSignIn()`    | `pages/SignUp.jsx` / `pages/SignIn.jsx`              |
| `initHomeSearch()`                 | `pages/Home.jsx`                                     |
| `applyFilters()`, Interest, pop-up | `pages/FindMatches.jsx`, `ProfileCard.jsx`, `ProfileModal.jsx` |
| `initPostDetails()`                | `pages/PostDetails.jsx`, `UploadBox.jsx`             |
| `initContact()`                    | `pages/Contact.jsx`                                  |
| helpers (`save`, `load`, `passwordProblems` ...) | `lib/storage.js`, `lib/validation.js`  |

The idea: instead of finding elements and changing them (`document.getElementById(...)`),
each page keeps its values in **state** (`useState`) and describes what the screen should look like for that state.
