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

## Publish an update

Edit and save files in `public/`, preview them locally, then run:

```sh
git add public
git commit -m "Update homepage"
git push
```

Pushing changes to `public/` on `main` starts the **Publish website** GitHub Action.
Watch it at https://github.com/tvanceparker/taylorvanceparker.dev/actions.
After it succeeds, visit https://taylorvanceparker.dev.
You can also run it manually from the Actions page using **Run workflow**.

Deployment uploads the contents of `public/` directly to Caddy's existing public directory.
It does not delete remote files. If you remove or rename a page locally, its old remote copy remains until explicitly removed.
Keep private files outside `public/`; everything there is intended to be published.

GitHub uses a separate deployment key stored in the `DEPLOY_SSH_KEY` Actions secret.
The server restricts that key to rsync uploads within the public directory, without shell access or file deletion.
Your personal SSH key stays on your Mac.

To undo a published change, use `git revert <commit>` and push the resulting commit.
