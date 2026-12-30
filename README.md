# Poppy Hostel

A copy of [poppyhostel.com](https://poppyhostel.com) built with Astro and edited in Pages CMS.

- Edit: https://poppyhosteladmin.nomadsoft.us
- Preview: https://poppyhostel.nomadsoft.us (rebuilds a minute or two after each push to `main`)

Home page content is in `src/content/home.yml` and the `/hostel` page is in `src/content/hostel.md`; photos are in `src/assets/site/`.
The design is in `src/styles/site.css`. The sign-up form isn't connected to a mailing list yet.

## Run locally

Use Node.js 24.22.2 or a newer 24.x release and npm. Clone your repository and run these commands from its root.

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/). Pull the latest commit after saving in Pages CMS.

MIT license: [LICENSE](LICENSE)
