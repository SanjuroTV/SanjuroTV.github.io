# Sanjuro's website

One page, made with Jekyll and served by GitHub Pages at `sanjurotv.github.io`. Merging to `master` publishes it.

- `index.html` is the page, `_layouts/default.html` what's around it. The list under "Featuring" is `_data/features.yml`, and every address
  on other sites is in `_data/links.yml`, with the install command.
- `_includes/picture.html` shows a picture in several widths, `assets/img/<name>-<width>.webp`. A new picture needs all the widths it names.
- The page loads nothing from other sites: fonts, pictures and scripts are here. `bin/check-site` makes sure of it.
- `bin/dev check` builds the page with GitHub's own builder, in Docker, and checks it. Run it before every push, and look at the page at
  the widths of a computer, a tablet and a phone when its looks changed.
- Say only what a released Sanjuro does. What's coming is called that.
- Plans live in `docs/plans/`, one file per feature, each with a task list. A pull request that does a step ticks it.
- No new page or section is built before its mockups have been looked at and one is chosen.

Every change goes through a pull request.

This repository is public. The rules in `.cursor/rules/` apply to all agents, not only Cursor: read every file there before
working on a change, and follow them in files, commit messages and pull requests. They're copies of Sanjuro's: change them
there, then here. The **Site** workflow fails when they differ.
