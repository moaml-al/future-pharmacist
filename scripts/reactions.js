'use strict';

// The quiz calls show once, after accepting an answer. Reviews never replay a reaction.
const reactions = (() => {
  const key = 'fp_applause';
  const sound = new Audio();
  const clip = './assets/applause.mp3';
  const praise = [
    'عاشت إيدچ، شطارتچ تفرّح!',
    'وردة، شنو هالتركيز الحلو!',
    'فخورين بيچ يا نجمة الصيدلة!',
    'جوابچ مضبوط، يا مبدعة!',
    'يا ذكية، حلّيتيها بامتياز!',
    'تستاهلين تاج على هالجواب!',
    'كلش شاطرة، استمرّي هيچ!',
    'هذي ثمرة تعبچ يا بطلة!'
  ];
  const support = [
    'إنتِ گدّها، أحبّ إصرارچ!',
    'عاشت إيدچ عَالمحاولة، كمّلي!',
    'فخورين بجهدچ، كل محاولة تعلّمچ.',
    'ولا يهمچ يا شاطرة، نتعلّم سوا!',
    'بطلة، ناخذها خطوة خطوة.',
    'محاولتچ تستاهل وردة، لا تستسلمين!',
    'إصرارچ حلو، خلي ثقتچ بنفسچ قوية!',
    'غلطة وتعدّي، تبقين نجمتنا!'
  ];
  let enabled;
  let timer;
  let mascot = Math.floor(Math.random() * mascotArt.count);
  let nextPraise = Math.floor(Math.random() * praise.length);
  let nextSupport = Math.floor(Math.random() * support.length);

  function paintSound() {
    const speaker = 'M11 4 5.5 9H2v6h3.5l5.5 5Z';
    const waves = enabled
      ? 'M15 8a5.7 5.7 0 0 1 0 8M18 4.5a10 10 0 0 1 0 15'
      : 'M16 9l6 6m0-6-6 6';
    const symbol = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${speaker + waves}"/></svg>`;
    $('#applauseBtn').innerHTML = $('.sound-symbol').innerHTML = symbol;
    $('.sound-state').textContent = enabled ? 'مفعّل' : 'مكتوم';
    for (const button of document.querySelectorAll('[data-action="applause"]')) {
      button.setAttribute('aria-pressed', String(enabled));
      button.title = enabled ? 'كتم التصفيق' : 'تشغيل التصفيق';
    }
  }
  function init() {
    enabled = read(key) !== 'off';
    paintSound();
    // A local blob also supports browsers that normally request byte ranges for audio.
    fetch(clip).then(response => {
      if (!response.ok) throw new Error('Audio unavailable');
      return response.blob();
    }).then(blob => {
      if (!sound.src) sound.src = URL.createObjectURL(blob);
    }).catch(() => { /* Try direct playback on the first correct answer. */ });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) dismiss();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') dismiss();
    });
  }
  function toggle() {
    enabled = !enabled;
    if (!enabled) sound.pause();
    save(key, enabled ? 'on' : 'off');
    paintSound();
    if (!drawer.open) toast(enabled ? 'التصفيق مفعّل' : 'تم كتم التصفيق');
  }
  function clap() {
    if (!sound.src) sound.src = clip;
    sound.currentTime = 0;
    sound.play().catch(error => {
      if (error.name !== 'AbortError' && enabled) toast('تعذّر تشغيل صوت التصفيق');
    });
  }
  function dismiss() {
    clearTimeout(timer);
    sound.pause();
    $('#reaction').hidden = true;
    $('#mascot').replaceChildren();
    $('#spokenPraise').textContent = '';
  }
  function show(correct, letter) {
    dismiss();
    const message = correct ? praise[nextPraise++ % praise.length] : support[nextSupport++ % support.length];
    const box = $('#reaction');
    box.dataset.result = correct ? 'correct' : 'retry';
    $('#mascot').innerHTML = mascotArt.draw(mascot++ % mascotArt.count, correct);
    $('#verdict').innerHTML = correct ? icon('check', 14) + 'صح' : `الصحيح <bdi>(${letter})</bdi>`;
    $('#praise').textContent = message;
    $('#spokenPraise').textContent = `الأميرة فاطمة، ${correct ? 'إجابة صحيحة' : 'الجواب الصحيح ' + letter}. ${message}`;
    box.hidden = false;
    timer = setTimeout(dismiss, correct ? 3200 : 4200);
    if (correct && enabled) clap();
  }
  return { init, toggle, show, dismiss };
})();
