(() => {
    const section = document.querySelector('.dormer-reviews');
    const grid = document.getElementById('dormer-review-cards');
    const extra = document.getElementById('dormer-review-extra');
    if (!section || !grid || !extra) return;

    const controls = section.querySelector('[data-dormer-review-tools]');
    const toggle = section.querySelector('[data-dormer-review-toggle]');
    const next = section.querySelector('[data-dormer-review-next]');
    const status = section.querySelector('[data-dormer-review-status]');
    const originals = [...grid.children].map(card => card.cloneNode(true));
    const reviews = [...originals, ...extra.content.children];
    if (reviews.length <= originals.length) return;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let paused = motion.matches || !('IntersectionObserver' in window);
    let visible = false;
    let hovered = false;
    let focused = false;
    let timer;
    const compact = matchMedia('(max-width: 700px)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    let source = compact.matches ? 1 : originals.length;
    let slot = 0;
    const canAutoplay = 'IntersectionObserver' in window;

    let transitioning = false;
    let transitionTimer;

    function render(manual) {
        if (transitioning) return;
        const current = grid.children[compact.matches ? 0 : slot];
        const card = reviews[source].cloneNode(true);

        function replaceContent() {
            current.replaceChildren(...card.children);
            current.classList.remove('is-review-leaving');
            if (!motion.matches) current.classList.add('is-review-new');
            source = (source + 1) % reviews.length;
            slot = (slot + 1) % originals.length;
            transitioning = false;
            if (manual) {
                const author = current.querySelector('figcaption').firstChild.textContent.trim();
                status.textContent = 'Nieuwe review van ' + author;
            }
        }

        current.classList.remove('is-review-new');
        if (motion.matches) {
            replaceContent();
        } else {
            transitioning = true;
            current.classList.add('is-review-leaving');
            transitionTimer = setTimeout(replaceContent, 160);
        }
    }

    function schedule() {
        clearTimeout(timer);
        if (paused || !visible || hovered || focused || document.hidden) return;
        timer = setTimeout(() => {
            render(false);
            schedule();
        }, 8000);
    }

    function updateToggle() {
        toggle.textContent = paused ? 'Automatisch wisselen starten' : 'Automatisch wisselen pauzeren';
    }

    grid.classList.add('is-rotating');
    compact.addEventListener?.('change', () => {
        clearTimeout(transitionTimer);
        transitioning = false;
        grid.replaceChildren(...originals.map(card => card.cloneNode(true)));
        source = compact.matches ? 1 : originals.length;
        slot = 0;
        schedule();
    });
    controls.hidden = false;
    toggle.hidden = !canAutoplay;
    updateToggle();
    toggle.addEventListener('click', () => {
        paused = !paused;
        updateToggle();
        schedule();
    });
    next.addEventListener('click', () => { render(true); schedule(); });
    section.addEventListener('pointerenter', event => { if (finePointer.matches && event.pointerType === 'mouse') { hovered = true; schedule(); } });
    section.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { hovered = false; schedule(); } });
    section.addEventListener('focusin', () => { focused = true; schedule(); });
    section.addEventListener('focusout', event => { focused = section.contains(event.relatedTarget); schedule(); });
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener?.('change', () => { if (motion.matches) { paused = true; updateToggle(); schedule(); } });
    if (canAutoplay) {
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting && entry.intersectionRatio >= .35;
            schedule();
        }, { threshold: .35 });
        observer.observe(grid);
    }
})();
