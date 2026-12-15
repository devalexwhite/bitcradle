import { escape, icon, links, shell } from '../_includes/site.js';

const photoSource = 'https://github.com/ardiri/dev-palmos/blob/d25b066f0eb346253f49fc06f80a37bf9099c0ef/!dev_conferences/palmsource2003-seminar/03-licensee_session-palm_solutions.pdf';

export default class ProjectPage {
  data() {
    return { pagination: { data: 'projects', size: 1, alias: 'project' }, permalink: data => `projects/${data.project.slug}/index.html` };
  }
  render({ project }) {
    const url = '/projects/' + project.slug + '/';
    const link = links(url);
    const game = project.slug === 'palmlatro';
    const device = project.image;
    const video = project.video;
    let artwork;
    if (video) {
      const source = link('/assets/media/' + video.file);
      artwork = `<video controls playsinline preload="metadata" width="1920" height="1080" poster="${link('/assets/media/' + video.poster)}" aria-label="${escape(project.name)} demo">
        <source src="${source}" type="video/mp4"><a href="${source}">Download the demo video</a>
      </video><figcaption>${escape(video.caption)}</figcaption>`;
    } else if (device) {
      artwork = `<img class="device" src="${link('/assets/images/' + device.file)}" alt="${escape(device.alt)}"><figcaption>${escape(device.caption)}</figcaption>`;
    } else {
      artwork = `<img class="project-icon" src="${link('/assets/icons/' + project.slug + '.svg')}" alt="">`;
    }
    let actions;
    if (project.download) {
      const repo = project.github ? `<a class="text-link" href="${escape(project.github)}">${icon('github')} View on GitHub</a>` : '';
      actions = `<div class="hero-actions"><a class="button" href="${escape(project.download)}">Download</a>${repo}</div>`;
    } else if (project.purchase) {
      actions = `<a class="button" href="${escape(project.purchase)}">Purchase</a>`;
    } else {
      actions = `<a class="button" href="${escape(project.github)}">${icon('github')}View on GitHub</a>`;
    }
    const readme = project.github ? `<a class="text-link" href="${escape(project.github)}#readme">Project README</a>` : '';
    const screenshots = project.screenshots ? `<section class="gallery screenshot-gallery" aria-labelledby="screenshots-heading"><h2 id="screenshots-heading">Screenshots</h2>
      <div class="screenshot-grid">${project.screenshots.map(shot => {
        const image = link(`/assets/images/${project.slug}/${shot.file}`);
        return `<figure><a href="${image}"><img src="${image}" width="${shot.width}" height="${shot.height}" loading="lazy" alt="${escape(shot.alt)}"></a><figcaption class="figure-caption">${escape(shot.caption)}</figcaption></figure>`;
      }).join('')}</div></section>` : '';
    const gameGallery = game ? `<section class="gallery"><h2>At the table</h2>
      <figure class="game-shot"><img src="${link('/assets/images/palmlatro-scoring-device.webp')}" loading="lazy" width="582" height="786" alt="Palmlatro’s scoring screen, with the playing cards across the bottom of a Palm Tungsten T display">
      <figcaption><p>A hand in play</p><span class="figure-caption">Game screenshot in a Tungsten T frame.</span><small>Device photograph from <a href="${photoSource}">Palm Solutions Group</a>.</small></figcaption></figure></section>` : '';
    return shell({ title: project.name + ' · Bitcradle', description: project.description, section: 'Projects', url,
      body: `<article class="project-page"><a class="crumb" href="${link('/')}#projects">All projects</a>
        <header class="project-mast${video ? ' project-mast--video' : ''}"><div class="project-intro"><h1>${escape(project.name)}</h1><p>${escape(project.description)}</p>
        ${actions}</div>
        <figure class="project-visual${video ? ' project-visual--video' : ''}">${artwork}</figure></header>${screenshots}
        <div class="project-body"><section class="body-copy"><h2>How it works</h2>${project.details.map(item => `<p>${escape(item)}</p>`).join('')}</section>
        <section class="body-copy"><h2>Get started</h2><p>${escape(project.install)}</p>${readme}</section></div>${gameGallery}</article>` });
  }
}
