# NFM · How do you identify a repeated gallery tile?

This study uses the original React Nice Resume sample data. **Twelve entries share six photos.** Some titles repeat as well. A gallery needs a way to distinguish the entries even when they look alike.

| Field | What it identifies | Where it fails |
| --- | --- | --- |
| Filename | The image on disk | Two cards can use the same photograph. |
| Title | A label visible to the reader | Titles repeat or change. |
| Position | The slot in this list | Reordering places a different project in that slot. |

The current layout is a static gallery. If it became an editable collection, I would add a stable project ID to each row before supporting reorder or selection across edits.

![Upstream React portfolio template](public/images/img.jpg)

<details>
<summary>Follow one gallery item and check its assets</summary>

## From file to page

[App.js](src/App.js) loads [resumeData.json](public/resumeData.json) over HTTP. The `main` object feeds the header, biography, contact and footer. `resume` holds education, work history and skills. `portfolio.projects` controls the gallery.

Try changing `main.name` to `Example Studio` and the first project title to `City walks`. Keep `01.jpg` as its image. After refreshing, the header should show the new name and the first gallery tile should show the new title above or below the original photograph. [Portfolio.js](src/Components/Portfolio.js) resolves filenames relative to `public/images/portfolio/`. Clicking a photo opens the image viewer. The sample `url` field does not control that interaction.

## Check and run

```sh
node check-profile.js
npm ci --legacy-peer-deps
npm start
```

The first step works without packages. It checks the profile shape and confirms that the profile and project images exist on disk. The app uses React 17 and react-scripts 4. Use `npm run build` for a static build in a compatible environment.

</details>

## Before adapting the template

Replace example links, contact data and images you do not own. The contact form needs a separate message handler. Legacy analytics is opt-in through `REACT_APP_GA_TRACKING_ID`. The screenshot illustrates the upstream layout.

Adapted from [Tim Baker's template](https://github.com/tbakerx/react-resume-template) via [React Nice Resume](https://github.com/nordicgiant2/react-nice-resume) ([upstream demo](https://nordicgiant2.github.io/react-nice-resume-page/index.html)). The header uses [particles-bg](https://github.com/lindelof/particles-bg). See the [MIT license](LICENSE).
