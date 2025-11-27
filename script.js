// mouse-based drag & swap for #drag1..#drag6 elements
// This responds to mousedown / mousemove / mouseup (so Cypress simulated events using MouseEvent work).

(() => {
  const draggables = Array.from(document.querySelectorAll('.draggable'));
  let draggingEl = null;         // the outer element being dragged (e.g. #drag3)
  let ghost = null;              // visual ghost copy
  let startX = 0;
  let startY = 0;

  function createGhost(sourceEl, x, y) {
    const g = sourceEl.cloneNode(true);
    g.style.position = 'fixed';
    g.style.left = `${x}px`;
    g.style.top = `${y}px`;
    g.style.pointerEvents = 'none';
    g.style.zIndex = 9999;
    g.style.opacity = '0.85';
    g.classList.add('drag-ghost');
    document.body.appendChild(g);
    return g;
  }

  function removeGhost() {
    if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
    ghost = null;
  }

  function onMouseDown(e) {
    // only left button
    if (e.button !== 0) return;
    draggingEl = e.currentTarget;
    draggingEl.classList.add('dragging');
    startX = e.clientX;
    startY = e.clientY;
    ghost = createGhost(draggingEl, e.clientX - 20, e.clientY - 20);

    // bind listeners to document so Cypress simulated mousemove/mouseup will be captured
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
    // prevent native text selection
    e.preventDefault();
  }

  function onMouseMove(e) {
    if (!draggingEl) return;
    // move ghost
    if (ghost) {
      ghost.style.left = `${e.clientX - 20}px`;
      ghost.style.top = `${e.clientY - 20}px`;
    }

    // highlight potential target under pointer
    const under = document.elementFromPoint(e.clientX, e.clientY);
    draggables.forEach(d => d.classList.remove('over'));
    if (!under) return;
    const candidate = under.closest('.draggable');
    if (candidate && candidate !== draggingEl) candidate.classList.add('over');
  }

  function onMouseUp(e) {
    if (!draggingEl) return;

    // find drop target
    const under = document.elementFromPoint(e.clientX, e.clientY);
    const dropTarget = under ? under.closest('.draggable') : null;

    // if valid swap target found and not same as source - swap <img> src inside inner .photo
    if (dropTarget && dropTarget !== draggingEl) {
      const srcImg = draggingEl.querySelector('.photo img');
      const tgtImg = dropTarget.querySelector('.photo img');
      if (srcImg && tgtImg) {
        // swap src attributes
        const tmp = srcImg.src;
        srcImg.src = tgtImg.src;
        tgtImg.src = tmp;
      }
    }

    // cleanup
    draggables.forEach(d => d.classList.remove('over'));
    draggingEl.classList.remove('dragging');
    removeGhost();
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
    draggingEl = null;
  }

  // attach listeners
  draggables.forEach(d => {
    d.addEventListener('mousedown', onMouseDown);
    // also support touch (optional)
    d.addEventListener('touchstart', (ev) => {
      const e = ev.touches[0];
      onMouseDown({ button: 0, currentTarget: d, clientX: e.clientX, clientY: e.clientY, preventDefault: ev.preventDefault.bind(ev) });
    }, {passive:false});
  });

  // Accessibility / keyboard swap (optional): allow Enter to pick up and Enter on other to swap
  let keyboardPick = null;
  draggables.forEach(d => {
    d.tabIndex = 0;
    d.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        if (!keyboardPick) {
          keyboardPick = d;
          d.classList.add('dragging');
        } else {
          if (keyboardPick !== d) {
            const a = keyboardPick.querySelector('.photo img');
            const b = d.querySelector('.photo img');
            if (a && b) {
              const t = a.src; a.src = b.src; b.src = t;
            }
          }
          keyboardPick.classList.remove('dragging');
          keyboardPick = null;
        }
      } else if (ev.key === 'Escape') {
        if (keyboardPick) {
          keyboardPick.classList.remove('dragging');
          keyboardPick = null;
        }
      }
    });
  });
})();
