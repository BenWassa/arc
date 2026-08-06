/* ==========================================================================
   The Arc — behaviour

   Everything here is enhancement. The document reads, navigates and prints
   with this file absent; nothing below is load-bearing for the content.
   ========================================================================== */

(() => {
  'use strict';

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

  /* --- Small DOM helper. Children are appended as text nodes unless they are
         already elements, so nothing typed by the reader is ever parsed as
         markup. ------------------------------------------------------------ */
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else if (value !== null && value !== false) node.setAttribute(key, value);
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(child));
    }
    return node;
  }

  /* ======================================================================
     Chapter menu (small screens)
     ====================================================================== */

  const menu = document.getElementById('chapter-menu');
  const menuButton = document.getElementById('menuButton');

  const ICON_OPEN = 'M4 7h16M4 12h16M4 17h16';
  const ICON_CLOSE = 'M5 5l14 14M19 5L5 19';

  // Everything the open menu covers. Marking these inert makes the overlay a
  // real modal — focus cannot walk out behind it — without hand-rolling a
  // focus trap that would need maintaining.
  const coveredRegions = [
    document.querySelector('.site-header'),
    document.getElementById('main'),
    document.querySelector('.site-footer')
  ].filter(Boolean);

  function setMenu(open) {
    menu.dataset.open = String(open);
    menu.toggleAttribute('inert', !open);
    for (const region of coveredRegions) region.toggleAttribute('inert', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close chapters' : 'Open chapters');
    menuButton.querySelector('path').setAttribute('d', open ? ICON_CLOSE : ICON_OPEN);
    document.body.style.overflow = open ? 'hidden' : '';

    if (open) {
      // The overlay is visibility:hidden until the open state is recalculated,
      // and a hidden element silently refuses focus. Reading a layout property
      // forces that recalculation now — requestAnimationFrame would not, since
      // it runs before style resolution for the frame.
      void menu.offsetHeight;
      menu.querySelector('a, button')?.focus();
    }
  }

  setMenu(false);

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (event) => {
    // Close on the close button, on any chapter link, and on the backdrop.
    if (event.target.closest('[data-close-menu], a') || event.target === menu) {
      setMenu(false);
    }
  });

  addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });

  /* ======================================================================
     In-page links

     The links work natively. All this adds is moving focus to the landing
     section, so a keyboard or screen-reader user continues from where the
     viewport went instead of from where they clicked.
     ====================================================================== */

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const id = decodeURIComponent(link.hash.slice(1));
    const target = id ? document.getElementById(id) : document.body;
    if (!target) return;

    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');

    // Let the browser own scrolling (CSS handles smoothness and scroll-margin),
    // then take focus without a second jump.
    requestAnimationFrame(() => target.focus({ preventScroll: true }));

    if (!id) {
      event.preventDefault();
      scrollTo({ top: 0, behavior: scrollBehavior });
      history.replaceState(null, '', location.pathname + location.search);
    }
  });

  /* ======================================================================
     Reading progress
     ====================================================================== */

  const progress = document.getElementById('progress');
  let progressFrame = 0;

  function updateProgress() {
    cancelAnimationFrame(progressFrame);
    progressFrame = requestAnimationFrame(() => {
      const range = document.documentElement.scrollHeight - innerHeight;
      const amount = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
      progress.style.transform = `scaleX(${amount})`;
    });
  }

  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  /* ======================================================================
     Which chapter am I in
     ====================================================================== */

  const navLinks = [...document.querySelectorAll('.chapter-nav a')];

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;

        for (const link of navLinks) {
          const isCurrent = link.hash.slice(1) === visible.target.id;
          if (isCurrent) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        }
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: [0, 0.15, 0.4, 0.7] }
    );

    for (const link of navLinks) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) observer.observe(section);
    }
  }

  /* ======================================================================
     The filter, running

     Five gates, asked one at a time. The answers never leave this function —
     no storage, no network, no analytics.
     ====================================================================== */

  const GATES = [
    {
      number: '01',
      question: 'Does this distribute capacity, or hoard it?',
      hint: 'The first gate, always. Concentration is the seductive choice and the brittle one.',
      short: 'Distributes capacity',
      clear: 'It distributes',
      flag: 'It hoards'
    },
    {
      number: '02',
      question: 'Would it survive with no audience?',
      hint: 'Strip every witness from the scenario and see what is left standing.',
      short: 'Survives without an audience',
      clear: 'It survives',
      flag: 'It evaporates'
    },
    {
      number: '03',
      question: 'Would the operator respect it, and the steward be proud of it?',
      hint: 'Competent, self-contained, un-needy — and serving something past me. Both have to sign.',
      short: 'Both would sign',
      clear: 'Both would',
      flag: 'Only one would'
    },
    {
      number: '04',
      question: 'Is this the code speaking, or the trigger?',
      hint: 'Principle and wound write in similar handwriting.',
      short: 'The code is speaking',
      clear: 'The code',
      flag: 'The trigger'
    },
    {
      number: '05',
      question: 'Does this measure me inward, or compare me outward?',
      hint: 'Motion driven by beating someone else is usually motion in the wrong direction at high speed.',
      short: 'Measured inward',
      clear: 'Inward',
      flag: 'Outward'
    }
  ];

  /* Verdicts are ordered by severity, not by gate number: the first gate that
     matches decides the headline. Gate 01 flips the burden of proof, so it
     outranks everything; a decision written by the trigger outranks the rest. */
  const VERDICTS = [
    {
      when: (flagged) => flagged.length === 0,
      headline: 'Clear.',
      instruction:
        'Nothing here is holding you back. Act — and let the work reach the conclusion before you do.'
    },
    {
      when: (flagged) => flagged.includes(0),
      headline: 'Burden flipped.',
      instruction:
        'This concentrates capacity rather than distributing it. That is not a refusal, but the proof is now yours to give: say plainly why this must be held rather than handed on.'
    },
    {
      when: (flagged) => flagged.includes(3),
      headline: 'The trigger is signing.',
      instruction:
        'Principle and wound write in similar handwriting, and this is the wound’s. Set it down. Read it again when the heat has gone, and see whether it still asks for the same thing.'
    },
    {
      when: (flagged) => flagged.includes(1) || flagged.includes(4),
      headline: 'A status game.',
      instruction:
        'Remove the audience and the appeal goes with it. Motion measured against someone else is motion in their direction — pick the version of this that survives an empty room.'
    },
    {
      when: () => true,
      headline: 'Half-held.',
      instruction:
        'One half of you would not sign this. Find the version the operator respects and the steward is proud of, and run it again.'
    }
  ];

  const runner = document.getElementById('runner');
  const stage = document.getElementById('runnerStage');

  if (runner && stage) {
    runner.hidden = false;

    const state = { subject: '', answers: [], step: 'start' };

    function reset() {
      state.subject = '';
      state.answers = [];
      state.step = 'start';
    }

    /* The five tick marks: cleared, flagged, current, or not yet reached. */
    function ticks(currentIndex) {
      return el(
        'div',
        { class: 'runner__ticks', 'aria-hidden': 'true' },
        GATES.map((gate, index) => {
          const answered = state.answers[index];
          const status = answered ? answered : index === currentIndex ? 'current' : 'pending';
          return el('span', { 'data-state': status });
        })
      );
    }

    function weighingLine() {
      if (!state.subject) return null;
      return el('p', { class: 'runner__weighing', text: `Weighing: ${state.subject}` });
    }

    function renderStart() {
      const begin = () => {
        state.subject = input.value.trim();
        state.step = 0;
        render();
      };

      const input = el('input', {
        type: 'text',
        id: 'runnerSubject',
        maxlength: '140',
        autocomplete: 'off',
        'data-focus': 'true',
        placeholder: 'Taking the promotion, cutting the project, sending the message…',
        onkeydown: (event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            begin();
          }
        }
      });

      return [
        el('label', { class: 'runner__subject', for: 'runnerSubject' }, 'What are you weighing?'),
        input,
        el(
          'div',
          { class: 'runner__actions' },
          el('button', { type: 'button', class: 'button button--primary', onclick: begin }, 'Begin'),
          el('button', { type: 'button', class: 'button', onclick: begin }, 'Skip the label')
        )
      ];
    }

    function renderGate(index) {
      const gate = GATES[index];

      const answer = (result) => {
        state.answers[index] = result;
        state.step = index + 1 < GATES.length ? index + 1 : 'verdict';
        render();
      };

      const back = () => {
        state.answers.length = index;
        state.step = index === 0 ? 'start' : index - 1;
        render();
      };

      return [
        el(
          'div',
          { class: 'runner__progress' },
          el('span', {}, `Gate ${gate.number} of 05`),
          ticks(index)
        ),
        el('h4', { class: 'runner__question', tabindex: '-1', 'data-focus': 'true' }, gate.question),
        el('p', { class: 'runner__hint' }, gate.hint),
        el(
          'div',
          { class: 'runner__actions' },
          el(
            'button',
            { type: 'button', class: 'button button--clear', onclick: () => answer('clear') },
            gate.clear
          ),
          el(
            'button',
            { type: 'button', class: 'button button--flag', onclick: () => answer('flag') },
            gate.flag
          ),
          el('button', { type: 'button', class: 'button', onclick: back }, 'Back')
        ),
        weighingLine()
      ];
    }

    function verdictFor(flagged) {
      return VERDICTS.find((verdict) => verdict.when(flagged));
    }

    function verdictText(verdict) {
      const lines = ['THE ARC — THE FILTER'];
      if (state.subject) lines.push(`Weighing: ${state.subject}`);
      lines.push('');
      GATES.forEach((gate, index) => {
        const status = state.answers[index] === 'clear' ? 'CLEAR' : 'FLAG';
        lines.push(`${gate.number}  ${gate.short.padEnd(30, '.')} ${status}`);
      });
      lines.push('', `VERDICT — ${verdict.headline}`, verdict.instruction);
      return lines.join('\n');
    }

    function renderVerdict() {
      const flagged = state.answers
        .map((answer, index) => (answer === 'flag' ? index : -1))
        .filter((index) => index >= 0);
      const verdict = verdictFor(flagged);

      const copyButton = el(
        'button',
        {
          type: 'button',
          class: 'button',
          onclick: async () => {
            const text = verdictText(verdict);
            try {
              await navigator.clipboard.writeText(text);
            } catch {
              // Clipboard API needs a secure context and permission; fall back
              // to a selection-based copy so the button still does its job.
              const field = el('textarea', { text, 'aria-hidden': 'true' });
              field.style.cssText = 'position:fixed;top:-1000px;opacity:0';
              document.body.append(field);
              field.select();
              try {
                document.execCommand('copy');
              } catch {
                copyButton.textContent = 'Press Ctrl+C';
                field.remove();
                return;
              }
              field.remove();
            }
            copyButton.textContent = 'Copied';
            setTimeout(() => {
              copyButton.textContent = 'Copy verdict';
            }, 2200);
          }
        },
        'Copy verdict'
      );

      return [
        el(
          'div',
          { class: 'runner__progress' },
          el('span', {}, `${String(GATES.length - flagged.length).padStart(2, '0')} of 05 cleared`),
          ticks(-1)
        ),
        el(
          'h4',
          { class: 'verdict__headline', tabindex: '-1', 'data-focus': 'true' },
          verdict.headline
        ),
        el('p', { class: 'verdict__instruction' }, verdict.instruction),
        el(
          'ul',
          { class: 'verdict__ledger' },
          GATES.map((gate, index) =>
            el(
              'li',
              {},
              el('span', {}, gate.number),
              el('span', {}, gate.short),
              el(
                'span',
                { class: 'verdict__state', 'data-state': state.answers[index] },
                state.answers[index] === 'clear' ? 'Clear' : 'Flag'
              )
            )
          )
        ),
        weighingLine(),
        el(
          'div',
          { class: 'runner__actions' },
          copyButton,
          el(
            'button',
            {
              type: 'button',
              class: 'button',
              onclick: () => {
                reset();
                render();
              }
            },
            'Run again'
          )
        )
      ];
    }

    function render() {
      const first = state.step === 'start' && state.answers.length === 0 && !stage.firstChild;

      stage.replaceChildren();
      if (state.step === 'start') stage.append(...renderStart().filter(Boolean));
      else if (state.step === 'verdict') stage.append(...renderVerdict().filter(Boolean));
      else stage.append(...renderGate(state.step).filter(Boolean));

      // Move focus to the new step so the reader is not stranded at the
      // button they just pressed — but never on the very first paint.
      if (!first) stage.querySelector('[data-focus]')?.focus({ preventScroll: true });
    }

    render();
  }

  /* ======================================================================
     App shell: install, connection, updates
     ====================================================================== */

  const installButton = document.getElementById('installApp');
  const connectionStatus = document.getElementById('connectionStatus');
  const updateToast = document.getElementById('updateToast');
  const reloadButton = document.getElementById('reloadApp');
  let installPrompt = null;

  function updateConnection() {
    connectionStatus.hidden = navigator.onLine;
  }

  addEventListener('online', updateConnection);
  addEventListener('offline', updateConnection);
  updateConnection();

  addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });

  installButton.addEventListener('click', async () => {
    if (!installPrompt) return;
    installButton.hidden = true;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
  });

  addEventListener('appinstalled', () => {
    installButton.hidden = true;
    installPrompt = null;
  });

  /* A revised manifesto is worth nothing if the reader keeps getting the old
     one. When a new service worker is waiting, say so and offer the reload. */
  if ('serviceWorker' in navigator) {
    addEventListener('load', async () => {
      try {
        const registration = await navigator.serviceWorker.register('./sw.js');

        const offerUpdate = (worker) => {
          if (!worker || !navigator.serviceWorker.controller) return;
          updateToast.hidden = false;
          reloadButton.onclick = () => {
            worker.postMessage('skip-waiting');
            reloadButton.disabled = true;
          };
        };

        offerUpdate(registration.waiting);

        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          installing?.addEventListener('statechange', () => {
            if (installing.state === 'installed') offerUpdate(installing);
          });
        });

        let reloading = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (reloading) return;
          reloading = true;
          location.reload();
        });

        registration.update();
      } catch (error) {
        console.error('Service worker registration failed:', error);
      }
    });
  }
})();
