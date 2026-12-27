const languages = {
  ko: { file: 'promotion-copy.txt', label: '홍보문 복사', copied: '한글 홍보문을 복사했습니다.',
    manual: 'Ctrl+C를 눌러 선택한 홍보문을 복사하세요.', error: '홍보문을 불러오지 못했습니다. 아래 텍스트 링크를 이용해 주세요.' },
  en: { file: 'promotion-copy-en.txt', label: 'Copy English text', copied: 'English promotion text copied.',
    manual: 'Press Ctrl+C to copy the selected text.', error: 'Could not load the promotion text. Open the text link below.' },
};

const options = document.querySelectorAll('[data-language]');
const copy = document.getElementById('copy-promotion');
const preview = document.getElementById('promotion-preview');
const status = document.getElementById('copy-status');
const trailer = document.getElementById('server-trailer');
let trailerLanguage = 'ko';
let selected = 'ko';
let loadVersion = 0;

async function selectLanguage(language) {
  selected = language;
  const version = ++loadVersion;
  const strings = languages[language];
  document.documentElement.lang = language;
  document.querySelectorAll('[data-edition]').forEach(edition => { edition.hidden = edition.dataset.edition !== language; });
  options.forEach(option => option.setAttribute('aria-pressed', String(option.dataset.language === language)));
  if (trailer && trailerLanguage !== language) {
    const suffix = language === 'en' ? '-en' : '';
    trailer.poster = `images/bartz-server-trailer${suffix}.jpg?v=language`;
    trailer.src = `images/bartz-server-trailer${suffix}.mp4?v=language`;
    trailerLanguage = language;
  }
  copy.textContent = strings.label;
  copy.lang = preview.lang = status.lang = language;
  copy.disabled = true;
  preview.value = '';
  status.textContent = '';
  try {
    const response = await fetch(strings.file, { cache: 'no-cache' });
    if (!response.ok) throw new Error('Promotion text unavailable');
    const message = await response.text();
    if (version !== loadVersion) return;
    preview.value = message.trim();
    copy.disabled = false;
  } catch {
    if (version === loadVersion) status.textContent = strings.error;
  }
}

options.forEach(option => option.addEventListener('click', () => selectLanguage(option.dataset.language)));
copy.addEventListener('click', async () => {
  const version = loadVersion;
  const strings = languages[selected];
  try {
    await navigator.clipboard.writeText(preview.value);
    if (version === loadVersion) status.textContent = strings.copied;
  } catch {
    if (version !== loadVersion) return;
    preview.focus();
    preview.select();
    status.textContent = strings.manual;
  }
});

const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
selectLanguage(requestedLanguage === 'en' ? 'en' : 'ko');
