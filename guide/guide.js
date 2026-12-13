const viewer = document.querySelector('#viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const picture = viewer.querySelector('img');
  const viewport = document.createElement('div');
  viewport.className = 'viewer-viewport';
  viewer.append(viewport);
  viewport.append(picture);
  document.querySelectorAll('figure a').forEach(link => {
    const thumbnail = link.querySelector('img');
    if (!thumbnail) return;
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      picture.src = link.href;
      picture.alt = thumbnail.alt;
      viewer.showModal();
      viewport.scrollTop = 0;
    });
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    picture.removeAttribute('src');
  });
}
const navigation = [...document.querySelectorAll('.toc a')];
function setActive() {
  const section = navigation.find(link => link.hash === location.hash);
  navigation.forEach(link => link.removeAttribute('aria-current'));
  if (section) section.setAttribute('aria-current', 'location');
}
window.addEventListener('hashchange', setActive);
setActive();

function openLinkedGuideSection() {
  const target = document.getElementById(location.hash.slice(1));
  const details = target?.closest('details.guide-details');
  if (!details || details.open) return;
  details.open = true;
  requestAnimationFrame(() => target.scrollIntoView());
}
window.addEventListener('hashchange', openLinkedGuideSection);
openLinkedGuideSection();
