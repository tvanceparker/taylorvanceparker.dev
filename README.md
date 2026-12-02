# Taylor’s website

Source for [taylorvanceparker.dev](https://taylorvanceparker.dev).

The site is plain HTML in `public/`. Edit `public/index.html` to change the homepage.

## Preview locally

From this folder, run:

```sh
python3 -m http.server 8000 --directory public
```

Then open http://localhost:8000. Press Control-C to stop the preview.

## Hosting

The live site runs on an Ubuntu Droplet with Docker Compose and Caddy.
Caddy serves the `public` folder directly, so HTML updates do not require a container restart.

Automatic deployment is not configured yet. Pushing to GitHub currently saves the source code only; it does not change the live website.
