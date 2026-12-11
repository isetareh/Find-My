const form = document.getElementById('listingForm');
const toast = document.getElementById('toast');
const formAlert = document.getElementById('formAlert');


const { toEn, toFa, todayJalali, rules } = Validators;

const today = todayJalali();
const todayStr = toFa(`${today[0]}/${String(today[1]).padStart(2, '0')}/${String(today[2]).padStart(2, '0')}`);
document.getElementById('date').value = todayStr;

function validateField(name) {
  const el = form.elements[name];
  const msg = rules[name](el.value, today);
  el.classList.toggle('invalid', !!msg);
  form.querySelector(`[data-for="${name}"]`).textContent = msg;
  return !msg;
}
Object.keys(rules).forEach(n => {
  form.elements[n].addEventListener('blur', () => validateField(n));
  form.elements[n].addEventListener('input', () => {
    if (form.elements[n].classList.contains('invalid')) validateField(n);
    if (!form.querySelector('.invalid')) formAlert.classList.remove('show');
  });
});

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// --- Success modal ---
const successModal = document.getElementById('successModal');
const successOk = document.getElementById('successOk');
function openSuccess() {
  successModal.classList.add('show');
  successOk.focus();
}
function closeSuccess() {
  successModal.classList.remove('show');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
successOk.addEventListener('click', closeSuccess);
successModal.addEventListener('click', e => { if (e.target === successModal) closeSuccess(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSuccess(); });

// --- Submit ---
form.addEventListener('submit', async e => {
  e.preventDefault();
  const results = Object.keys(rules).map(validateField);
  if (results.includes(false)) {
    formAlert.classList.add('show');
    formAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
    form.querySelector('.invalid')?.focus({ preventScroll: true });
    return;
  }
  formAlert.classList.remove('show');
  const data = {
    type: form.elements.type.value,
    title: form.elements.title.value.trim(),
    description: form.elements.desc.value.trim(),
    category: form.elements.category.value,
    place: form.elements.place.value.trim(),
    date: toEn(form.elements.date.value.trim())
  };
  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  try {
    //api adress
    // await fetch('/api/listings', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data)
    // });
    console.log('Listing payload:', data);
    await new Promise(r => setTimeout(r, 600));
    openSuccess();
    form.reset();
    document.getElementById('date').value = todayStr;
  } catch (err) {
    showToast('ثبت آگهی انجام نشد. دوباره امتحان کن.');
  } finally {
    btn.disabled = false;
  }
});

document.getElementById('cancelBtn').addEventListener('click', () => {
  if (confirm('آگهی ذخیره نمی‌شه. مطمئنی؟')) history.back();
});
