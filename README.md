# NFM · React portfolio study

This copy of React Nice Resume uses the original sample profile. Its most useful example is the project gallery. Twelve entries in one JSON array reuse six photographs. A project title and an image can both occur more than once, so neither makes a reliable key by itself.

![Upstream template preview](public/images/img.jpg)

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

## Before adapting the template

Replace example links, contact data and images you do not own. The contact form needs a separate message handler. Legacy analytics is opt-in through `REACT_APP_GA_TRACKING_ID`. The screenshot illustrates the upstream layout.

Adapted from [Tim Baker's template](https://github.com/tbakerx/react-resume-template) via [React Nice Resume](https://github.com/nordicgiant2/react-nice-resume) ([upstream demo](https://nordicgiant2.github.io/react-nice-resume-page/index.html)). The header uses [particles-bg](https://github.com/lindelof/particles-bg). See the [MIT license](LICENSE).
