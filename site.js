function select(group, callback) {
  const buttons = [...document.querySelectorAll(`${group} button`)];
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    buttons.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
    callback(button, i);
  }));
}

select('.demo .toggle', button => {
  document.querySelector('.demo .pair').classList.toggle('single', button.dataset.mode === 'single');
});

function renderTable() {
  const dataset = document.querySelector('[data-set][aria-pressed=true]');
  const split = document.querySelector('[data-split][aria-pressed=true]');
  const index = Number(dataset.dataset.set) + Number(split.dataset.split);
  document.querySelector('caption').textContent = `${dataset.textContent} · ${split.textContent}`;
  const body = document.querySelector('tbody');
  body.replaceChildren();
  for (const [name, scores] of Object.entries(results)) {
    const row = body.insertRow();
    const title = document.createElement('th');
    title.scope = 'row';
    title.textContent = name;
    row.append(title);
    scores[index].forEach(value => { row.insertCell().textContent = value; });
    row.style.setProperty('--score', `${100 * scores[index][0] / results.A3R[index][0]}%`);
  }
}
select('[aria-label="Benchmark"]', renderTable);
select('[aria-label="Split"]', renderTable);
renderTable();

// Vertical boundaries in the original qualitative comparison figure.
const bounds = [0, 197, 366, 555, 756, 961];
select('#scenes', (button, i) => {
  const crop = document.querySelector('#crop');
  crop.style.aspectRatio = `780 / ${bounds[i + 1] - bounds[i]}`;
  crop.firstChild.style.transform = `translateY(-${100 * bounds[i] / 961}%)`;
  crop.firstChild.alt = `${button.textContent}: scene, ground truth, A3R and three baseline predictions`;
});

const copy = document.querySelector('#copy');
copy.addEventListener('click', async () => {
  const bib = document.querySelector('code');
  try {
    await navigator.clipboard.writeText(bib.textContent);
    copy.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(bib);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copy.textContent = 'Selected — press Ctrl/Cmd+C';
  }
  setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 2500);
});
