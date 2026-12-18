'use strict';
(function () {
  const UI = window.ArcadiaUI;
  if (!UI) return;

  const questions = [
    {
      stem: 'How many lanterns will be lit when the repeat loop above finishes running?',
      options: [
        { key: 'A', label: '1 lantern — the loop stops after the first step' },
        { key: 'B', label: '4 lanterns — range(4) repeats the steps 4 times' },
        { key: 'C', label: '8 lanterns — each command runs twice' },
        { key: 'D', label: '0 lanterns — loops never run automatically' }
      ],
      correctIndex: 1,
      hint: 'Look closely at range(4) in the code box. The number inside range(...) tells Python how many times to repeat the indented commands.'
    },
    {
      stem: 'Why do coders use a repeat loop instead of copying the same line 10 times?',
      options: [
        { key: 'A', label: 'It keeps code shorter, clearer, and much easier to update' },
        { key: 'B', label: 'It changes the color of the computer screen' },
        { key: 'C', label: 'It deletes all saved variables automatically' },
        { key: 'D', label: 'It prevents functions from being used' }
      ],
      correctIndex: 0,
      hint: 'Think about what happens if you need to change 10 steps to 20 steps: with a loop, you only change one number!'
    }
  ];

  let currentIndex = 0;
  let selectedIndex = null;
  let earnedStars = 1;
  let checkedCorrect = false;

  const progressSlot = document.getElementById('lesson-progress-slot');
  const starSlot = document.getElementById('lesson-star-slot');
  const mentorIntroSlot = document.getElementById('mentor-intro-slot');
  const helpCardSlot = document.getElementById('help-card-slot');

  const questionView = document.getElementById('question-view');
  const completionView = document.getElementById('completion-view');
  const completeStarSlot = document.getElementById('complete-star-slot');
  const counterEl = document.getElementById('question-counter');
  const stemEl = document.getElementById('question-stem');
  const optionList = document.getElementById('option-list');
  const btnCheck = document.getElementById('btn-check-answer');
  const btnHint = document.getElementById('btn-read-hint');
  const btnNext = document.getElementById('btn-next-question');
  const btnReplay = document.getElementById('btn-replay-lesson');
  const feedbackSlot = document.getElementById('feedback-slot');
  const hintSlot = document.getElementById('hint-slot');

  // Render Mentor Dialogue Boxes using shared ArcadiaUI component
  mentorIntroSlot.replaceChildren(
    UI.createDialogueBox({
      speaker: 'Academy Guide',
      role: 'Lesson Mentor',
      portraitSrc: '../assets/academy-guide-portrait.jpg',
      text: 'Welcome to Lesson 2! Read the short loop example below, pick an answer, and press Check Answer. Need a clue? Press Read Hint anytime!'
    })
  );

  helpCardSlot.replaceChildren(
    UI.createDialogueBox({
      speaker: 'Academy Guide',
      role: 'About & Help',
      portraitSrc: '../assets/academy-guide-portrait.jpg',
      text: 'Every io Tech Academy course keeps your learning clear and calm. Use Tab and Enter for keyboard navigation, save your progress with your Student ID, and return to Legends of Arcadia whenever you are ready.',
      choices: [
        {
          label: 'Jump to Practice',
          style: 'arc-btn--gold arc-btn--sm',
          onClick: () => document.getElementById('section-practice')?.scrollIntoView({ behavior: 'smooth' })
        },
        {
          label: 'Back to Academy Hub',
          style: 'arc-btn--quiet arc-btn--sm',
          onClick: () => { window.location.href = '../index.html'; }
        }
      ]
    })
  );

  function renderHeaderStatus(completedCount) {
    progressSlot.replaceChildren(
      UI.createProgressBar({
        label: 'Lesson 2 Progress',
        current: completedCount,
        total: questions.length,
        emerald: completedCount === questions.length
      })
    );
    starSlot.replaceChildren(UI.createStarStrip(earnedStars, 3, 'Stars'));
  }

  function renderQuestion() {
    const q = questions[currentIndex];
    selectedIndex = null;
    checkedCorrect = false;
    questionView.hidden = false;
    completionView.hidden = true;
    btnNext.hidden = true;
    btnCheck.disabled = false;
    feedbackSlot.replaceChildren();
    hintSlot.hidden = true;
    hintSlot.replaceChildren();

    counterEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    stemEl.textContent = q.stem;
    renderHeaderStatus(currentIndex);

    optionList.replaceChildren();
    q.options.forEach((opt, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'arc-option';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      btn.dataset.index = String(idx);

      const key = document.createElement('span');
      key.className = 'arc-option__key';
      key.textContent = opt.key;

      const label = document.createElement('span');
      label.className = 'arc-option__label';
      label.textContent = opt.label;

      const status = document.createElement('span');
      status.className = 'arc-option__status';

      btn.append(key, label, status);
      btn.addEventListener('click', () => selectOption(idx));
      li.append(btn);
      optionList.append(li);
    });
  }

  function selectOption(idx) {
    if (checkedCorrect) return;
    selectedIndex = idx;
    const buttons = optionList.querySelectorAll('.arc-option');
    buttons.forEach((btn, i) => {
      btn.classList.remove('is-selected', 'is-incorrect', 'is-correct');
      btn.setAttribute('aria-checked', i === idx ? 'true' : 'false');
      btn.querySelector('.arc-option__status').textContent = '';
      if (i === idx) btn.classList.add('is-selected');
    });
    feedbackSlot.replaceChildren();
  }

  btnCheck.addEventListener('click', () => {
    const q = questions[currentIndex];
    if (selectedIndex === null) {
      feedbackSlot.replaceChildren(
        UI.createAlert({ kind: 'warning', text: 'Pick one answer choice first, then press Check Answer.' })
      );
      return;
    }

    const buttons = optionList.querySelectorAll('.arc-option');
    const chosenBtn = buttons[selectedIndex];
    if (selectedIndex === q.correctIndex) {
      checkedCorrect = true;
      chosenBtn.classList.remove('is-selected');
      chosenBtn.classList.add('is-correct');
      chosenBtn.querySelector('.arc-option__status').textContent = '✓ Correct';
      earnedStars = Math.min(3, earnedStars + 1);
      renderHeaderStatus(currentIndex + 1);
      feedbackSlot.replaceChildren(
        UI.createAlert({ kind: 'success', text: 'Correct! Well reasoned — you unlocked the next step.' })
      );
      btnNext.hidden = false;
      btnNext.textContent = currentIndex < questions.length - 1 ? 'Next Question ▸' : 'Finish Lesson ★';
    } else {
      chosenBtn.classList.remove('is-selected');
      chosenBtn.classList.add('is-incorrect');
      chosenBtn.querySelector('.arc-option__status').textContent = '✕ Try again';
      feedbackSlot.replaceChildren(
        UI.createAlert({ kind: 'error', text: 'Not quite yet — try another answer or press Read Hint for a friendly clue!' })
      );
    }
  });

  btnHint.addEventListener('click', () => {
    const q = questions[currentIndex];
    hintSlot.hidden = false;
    hintSlot.replaceChildren(
      UI.createDialogueBox({
        speaker: 'Academy Guide',
        role: 'Hint',
        portraitSrc: '../assets/academy-guide-portrait.jpg',
        text: q.hint,
        variant: 'parchment',
        compact: true
      })
    );
  });

  btnNext.addEventListener('click', () => {
    if (currentIndex < questions.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      questionView.hidden = true;
      completionView.hidden = false;
      renderHeaderStatus(questions.length);
      completeStarSlot.replaceChildren(UI.createStarStrip(earnedStars, 3, 'Stars Earned'));
    }
  });

  btnReplay.addEventListener('click', () => {
    currentIndex = 0;
    earnedStars = 1;
    renderQuestion();
  });

  // Top nav smooth scrolling
  document.getElementById('nav-lessons')?.addEventListener('click', () => {
    document.getElementById('section-lessons')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('nav-practice')?.addEventListener('click', () => {
    document.getElementById('section-practice')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('nav-help')?.addEventListener('click', () => {
    document.getElementById('section-states')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelectorAll('.ds-open-lesson').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('section-practice')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Location theme switcher
  const themeButtons = document.querySelectorAll('[data-theme-choice]');
  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.themeChoice;
      UI.applyTheme(choice);
      themeButtons.forEach((other) => {
        const active = other === btn;
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
        other.classList.toggle('arc-btn--gold', active);
        other.classList.toggle('arc-btn--quiet', !active);
      });
    });
  });

  renderQuestion();
})();
