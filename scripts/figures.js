// Indexed before shuffling so older offline copies of both lectures also get figures.
const immuneFigures = {
  'physio_lec4.json': (`
    organs parts drain fluid watch defense watch targets layers layers
    layers time time time organs spleen spleen barrier node node
    organs gut node node marrow blood lineage lineage blood lineage
    organs blood diverse diverse celltypes celltypes present team phago signal
    memory team splitcell diverse clones granules granules granules mast granules
    inflame inflame coat inflame granules granules defense layers defense ab
    serum igtypes igtypes igtypes splitcell cluster block coat pore cascade
    cascade cascade barrier protein split split inflame protein coat cascade
    parts cascade split primed mast vascular airway choices vaccine defense
    transfer time barrier memory barrier celltypes memory fluid network orgchart
    gut fluid fluid flow orgchart flow network node gut orgchart
    spleen spleen orgchart orgchart orgchart orgchart gut orgchart orgchart orgchart
    signal coat node marrow watch present igtypes parts
  `).trim().split(/\s+/),
  'physio_lec5.json': (`
    targets defense memory milk transfer abtest vaccine transfer vaccine lineage
    phago phago blood present team memory defense time diverse antigen
    memory parts time diverse time coat celltypes celltypes coat watch
    targets present present contact target clones targets present diverse coat
    block targets contact clones contact coat coat phago signal cytokine
    cytokine splitcell block block signal serum phago granuloma granuloma granuloma
    granuloma present signal targets memory receptor receptor antigen present signal
    celltypes signal cytokine granuloma signal present signal clones signal primed
    granules igtypes signal cytokine cytokine inflame inflame watch target target
    target target signal celltypes receptor antigen contact splitcell clones ab
    ab ab ab igtypes igtypes igtypes igtypes igtypes igtypes igtypes
    igtypes serum igtypes igtypes serum milk primed abtest timing memory
    timing timing timing timing timing timing timing avidity antigen defense
    primed abparts abparts cascade cascade cascade coat effector effector effector
    effector effector watch transfer present celltypes signal targets
  `).trim().split(/\s+/)
};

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
  } else if (/^r-[a-z]+$/.test(ids[0])) {
    atlas = 'reproduction';
    description = 'Reproductive physiology diagram';
  } else if (/^[a-z]+$/.test(ids[0])) {
    atlas = 'immunity';
    description = 'Immune system illustration';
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
