const viewer = document.querySelector('#viewer');
const picture = viewer.querySelector('img');
document.querySelectorAll('figure a').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof viewer.showModal !== 'function') return;
    event.preventDefault();
    picture.src = link.href;
    picture.alt = link.querySelector('img').alt;
    viewer.showModal();
  });
});
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { picture.removeAttribute('src'); });
const navigation = [...document.querySelectorAll('.toc a')];
function setActive() {
  const section = navigation.find(link => link.hash === location.hash);
  navigation.forEach(link => link.removeAttribute('aria-current'));
  if (section) section.setAttribute('aria-current', 'location');
}
window.addEventListener('hashchange', setActive);
setActive();
