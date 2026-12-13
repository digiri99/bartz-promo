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
  if (!target) return;
  let changed = false;
  for (let parent = target; parent; parent = parent.parentElement) {
    if (parent.matches('details[data-guide-disclosure]') && !parent.open) {
      parent.open = true;
      changed = true;
    }
  }
  if (changed) requestAnimationFrame(() => target.scrollIntoView());
}
window.addEventListener('hashchange', openLinkedGuideSection);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) openLinkedGuideSection();
});
openLinkedGuideSection();
