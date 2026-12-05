
const clock = document.getElementById('clock');
const toast = document.getElementById('toast');

function tick() {
  clock.textContent = new Date().toLocaleTimeString('fa-IR', {
    hour12: false
  });
}
tick();
setInterval(tick, 1000);

let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelectorAll('[data-action]').forEach(button => {
  button.addEventListener('click', () => {
    notify('فرمان «' + button.dataset.action + '» در نسخه نمایشی ثبت شد.');
  });
});

const note = document.getElementById('note');
const saved = localStorage.getItem('taha-lab-note');

if (saved) note.value = saved;

document.getElementById('save-note').addEventListener('click', () => {
  localStorage.setItem('taha-lab-note', note.value);
  document.getElementById('save-state').textContent = 'ذخیره شد روی همین دستگاه.';
  notify('یادداشت کارگاه ذخیره شد.');
});

// NOVA VOICE SYSTEM
const voiceButton = document.getElementById('voice-button');
const stopButton = document.getElementById('stop-voice');
const voiceStatus = document.getElementById('voice-status');
const voiceResult = document.getElementById('voice-result');

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;

function speak(message) {
  if (!('speechSynthesis' in window)) {
    voiceResult.textContent = message;
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = 'fa-IR';
  utterance.rate = 0.9;

  window.speechSynthesis.speak(utterance);
  voiceResult.textContent = message;
}

function handleCommand(text) {
  const command = text.trim().toLowerCase();
  voiceResult.textContent = 'شنیدم: ' + text;

  if (command.includes('سلام')) {
    speak('سلام طاها! نوا آماده به کار است.');
  } else if (command.includes('ساعت')) {
    const time = new Date().toLocaleTimeString('fa-IR');
    speak('ساعت الان ' + time + ' است.');
  } else if (command.includes('راهنما')) {
    speak('برای شروع، سلام بگو یا درباره ساعت سؤال کن.');
  } else if (command.includes('نوا')) {
    speak('بله طاها، گوش می‌کنم.');
  } else {
    speak('فرمان را شنیدم، اما هنوز این قابلیت به من آموزش داده نشده.');
  }
}

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'fa-IR';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    voiceStatus.textContent = 'در حال شنیدن';
    voiceResult.textContent = 'نوا گوش می‌کند...';
  };

  recognition.onresult = event => {
    const text = event.results[0][0].transcript;
    handleCommand(text);
  };

  recognition.onerror = event => {
    voiceStatus.textContent = 'خطا در دریافت صدا';
    voiceResult.textContent = 'مشکل میکروفون یا تشخیص صدا: ' + event.error;
  };

  recognition.onend = () => {
    voiceStatus.textContent = 'آماده';
  };
} else {
  voiceStatus.textContent = 'مرورگر پشتیبانی نمی‌کند';
  voiceResult.textContent =
    'تشخیص گفتار در این مرورگر در دسترس نیست.';
}

voiceButton.addEventListener('click', () => {
  if (!recognition) {
    speak('تشخیص گفتار در این مرورگر پشتیبانی نمی‌شود.');
    return;
  }

  try {
    window.speechSynthesis.cancel();
    recognition.start();
  } catch (error) {
    voiceResult.textContent = 'لطفاً چند لحظه صبر کن و دوباره امتحان کن.';
  }
});

stopButton.addEventListener('click', () => {
  if (recognition) recognition.stop();
  window.speechSynthesis.cancel();
  voiceStatus.textContent = 'متوقف شد';
  voiceResult.textContent = 'صدای نوا متوقف شد.';
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
