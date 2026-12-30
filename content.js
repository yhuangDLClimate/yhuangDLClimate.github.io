// Edit or add entries here. Images are optional: set image to a local path when available.
const publications = [
  {tag:'PREPRINT · 2026', title:'Flexible generation of daily Earth system model projections across radiative forcing scenarios', authors:'Y. Huang, S. Bathiany, S. Yang, P. Hess, M. Aich & N. Boers', venue:'arXiv preprint', description:'Generative modelling for flexible climate projections across radiative forcing scenarios.', url:'https://arxiv.org/abs/2607.21382', theme:'projection', image:'assets/climate-projections-figure1.png', post:'posts/climate-projections.html'},
  {tag:'NATURE MACHINE INTELLIGENCE · 2024', title:'Deep learning for predicting rate-induced tipping', authors:'Y. Huang, S. Bathiany, P. Ashwin & N. Boers', venue:'Nature Machine Intelligence', description:'Using deep learning to anticipate transitions associated with the rate of environmental change.', url:'https://doi.org/10.1038/s42256-024-00937-0', theme:'tipping', image:'assets/tipping-figure1.png', post:'posts/rate-induced-tipping.html'},
  {tag:'NATURE COMMUNICATIONS · 2025', title:'Evidence for preferred propagating terrestrial heatwave pathways due to Rossby wave activity', authors:'M. Wang, Y. Huang, C. L. E. Franzke, N. Yuan, Z. Fu & N. Boers', venue:'Nature Communications', description:'Discovering preferred pathways of terrestrial heatwave propagation and their connection to anomalous atmospheric circulations.', url:'https://doi.org/10.1038/s41467-025-60104-w', theme:'extremes', image:'assets/heatwave-figure1.png', post:'posts/heatwave-pathways.html'},
  {tag:'CHAOS · 2020', title:'Detecting causality from time series in a machine learning framework', authors:'Y. Huang, Z. Fu & C. L. E. Franzke', venue:'Chaos', description:'A machine learning framework for uncovering causal relationships from time series.', url:'https://pubs.aip.org/aip/cha/article/30/6/063116/286843', theme:'causality', image:'assets/causality-figure4.png', post:'posts/reservoir-causality.html'},
  {tag:'THEORETICAL AND APPLIED CLIMATOLOGY · 2019', title:'Enhanced time series predictability with well-defined structures', authors:'Y. Huang & Z. Fu', venue:'Theoretical and Applied Climatology', description:'Exploring the inherent relationship between time series structure and predictability.', url:'https://doi.org/10.1007/s00704-019-02836-6', theme:'predictability', image:'assets/thesis-figure-3-7.png', post:'posts/time-series-predictability.html'}
];
const projects = [
  {tag:'2023–2025 · COMPLETED', title:'Machine learning for predicting extreme events and abrupt transitions', description:'An Alexander von Humboldt Research Fellowship project exploring how machine learning can help predict extreme events and abrupt transitions in the climate system.', role:'Principal investigator / awardee', theme:'tipping'},
  {tag:'2024–2028 · COLLABORATION', title:'ClimTip', description:'A Horizon Europe project focused on quantifying climate tipping points and their impacts.', role:'Project contributor', theme:'projection'}
];
function makeCard(item, project = false) {
  const article = document.createElement('article'); article.className = 'card';
  const visual = document.createElement('div'); visual.className = `card-visual ${item.theme || 'projection'}`; visual.setAttribute('aria-hidden','true');
  if (item.image) { const image=document.createElement('img'); image.src=item.image; image.alt=''; visual.append(image); }
  const body=document.createElement('div'); body.className='card-body';
  const tag=document.createElement('p'); tag.className='card-tag'; tag.textContent=item.tag;
  const title=document.createElement('h3'); title.textContent=item.title;
  if (project) { body.append(tag,title); } else { body.append(title,tag); }
  if (item.authors) {const authors=document.createElement('p'); authors.className='authors'; authors.textContent=item.authors; body.append(authors);}
  const desc=document.createElement('p'); desc.textContent=item.description; body.append(desc);
  if (item.role) {const role=document.createElement('p'); role.className='authors'; role.textContent=item.role; body.append(role);}
  if (item.post) {const link=document.createElement('a'); link.href=item.post; link.textContent='Read research note'; body.append(link);}
  if (item.url) {const link=document.createElement('a'); link.href=item.url; link.textContent='Read publication'; link.className='paper-link'; body.append(link);}
  if (project) { article.append(body); } else { article.append(visual,body); } return article;
}
publications.forEach(item => document.querySelector('#publication-list').append(makeCard(item)));
projects.forEach(item => document.querySelector('#project-list').append(makeCard(item,true)));

// The full publication list is grouped in publications-data.js.
allPublications.forEach(group => {
  const details = document.createElement('details'); details.className = 'publication-group';
  const summary = document.createElement('summary'); summary.textContent = `${group.heading} (${group.items.length})`;
  const list = document.createElement('ol');
  group.items.forEach(citation => {
    const item = document.createElement('li');
    const match = citation.match(/(?:10\.\d{4,9}\/[^\s]+|arXiv:\d{4}\.\d{4,5})/);
    if (!match) { item.textContent = citation; }
    else {
      const position = match.index; item.append(document.createTextNode(citation.slice(0, position)));
      const link = document.createElement('a'); link.textContent = match[0];
      link.href = match[0].startsWith('arXiv:') ? 'https://arxiv.org/abs/' + match[0].slice(6) : 'https://doi.org/' + match[0];
      item.append(link, document.createTextNode(citation.slice(position + match[0].length)));
    }
    list.append(item);
  });
  details.append(summary, list); document.querySelector('#all-publications').append(details);
});
