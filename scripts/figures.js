const figureDialog = document.getElementById('figureDialog');

function questionIllustration(question) {
  if (!question.figure) return '';
  const ids = question.figure.split(' ');
  let atlas, description;
  if (ids.every(id => /^m\d+$/.test(id))) {
    atlas = 'molecules';
    description = 'Chemical structure';
  } else if (ids.length !== 1) {
    return '';
  } else if (/^b-[a-z]+$/.test(ids[0])) {
    atlas = 'microbiology-questions';
    description = ids[0] === 'b-position'
      ? 'Rod I has an inclusion halfway along its length, II just short of the tip and III at the tip.'
      : 'Medical microbiology diagram';
  } else if (/^p-[a-z]+$/.test(ids[0])) {
    atlas = 'physical';
    description = 'Physical pharmacy diagram';
  } else {
    return '';
  }
  const diagrams = ids.map((id,i) => `
    <span class="diagram">
      <svg role="img" aria-label="${description}${ids.length > 1 ? ' ' + (i+1) : ''}" stroke-linecap="round" stroke-linejoin="round">
        <use href="./assets/${atlas}.svg#${id}" width="100%" height="100%"></use>
      </svg>
      ${ids.length > 1 ? '<b>' + ['I','II','III'][i] + '</b>' : ''}
    </span>`).join('');
  return `<button type="button" data-action="figure" class="question-figure" aria-label="تكبير رسم السؤال ${question.id+1}" aria-haspopup="dialog">
    <span class="diagram-set" dir="ltr">${diagrams}</span>
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6M10 7v6"/>
    </svg>
  </button>`;
}

function enlargeFigure(button) {
  const number = Number(button.closest('[data-q]').dataset.q) + 1;
  document.getElementById('figureTitle').textContent = 'رسم السؤال ' + number;
  figureDialog.querySelector('.diagram-set').replaceChildren(
    ...Array.from(button.querySelectorAll('.diagram'), diagram => diagram.cloneNode(true))
  );
  figureDialog.showModal();
  figureDialog.scrollTop = 0;
}
figureDialog.addEventListener('click', event => {
  if (event.target !== figureDialog) return;
  const box = figureDialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) figureDialog.close();
});
