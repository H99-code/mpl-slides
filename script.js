const blockFiles = [
  "slides/block1.html"
];

async function loadBlocks() {
  const contents = await Promise.all(blockFiles.map(async file => {
    const response = await fetch(file);
    if (!response.ok) throw new Error(`Fehler beim Laden: ${file}`);
    return response.text();
  }));
  document.querySelector('.slides').innerHTML = contents.join('\n');
  Reveal.on('ready', fitBlock);
  Reveal.on('slidechanged', fitBlock);
  await Reveal.initialize({
    width: 1600,
    height: 900,
    margin: 0.04,
    controls: true,
    progress: true,
    center: true,
    hash: false,
    transition: 'slide',
    backgroundTransition: 'fade',
    slideNumber: true
  });
  fitBlock();
}

function fitBlock() {
  document.querySelectorAll('.slides > section.present').forEach(slide => {
    let wrap = slide.querySelector(':scope > .block-fit');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'block-fit';
      [...slide.children]
        .filter(el => !el.classList.contains('slide-number'))
        .forEach(el => wrap.appendChild(el));
      slide.prepend(wrap);
    }
    wrap.style.transform = 'none';
    wrap.style.transformOrigin = 'top left';
    wrap.style.width = '100%';
    if (wrap.scrollHeight > 760) {
      wrap.style.transform = `scale(${760 / wrap.scrollHeight})`;
    }
  });
}

loadBlocks().catch(error => {
  console.error(error);
  document.querySelector('.slides').textContent = error.message;
});
