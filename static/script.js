const $ = id => document.getElementById(id);
const form = $('form'), panel = $('panel'), btn = $('btn');

$('grades').innerHTML = [...'ABCDEFG'].map(g =>
  `<label><input type="radio" name="loan_grade" value="${g}" ${g === 'B' ? 'checked' : ''}><span>${g}</span></label>`).join('');

const ratio = () => {
  const income = +form.person_income.value;
  return income > 0 ? +form.loan_amnt.value / income : 0;
};

function reset() {
  panel.className = '';
  $('pct').textContent = '–';
  $('arc').style.strokeDashoffset = 100;
  $('needle').style.transform = 'rotate(0deg)';
  $('mark').style.opacity = 0;
}

function updateRatio() {
  const r = ratio();
  $('ratio').textContent = (r * 100).toFixed(0) + '%';
  $('ratioBar').style.width = Math.min(r * 100, 100) + '%';
}

form.addEventListener('input', () => {
  updateRatio();
  if (panel.className && !btn.disabled) {
    reset();
    $('verdict').textContent = 'Details changed';
    $('detail').textContent = 'Check risk again to update the result.';
  }
});

function countUp(target) {
  const start = performance.now();
  const step = now => {
    const t = Math.max(0, Math.min((now - start) / 1200, 1));
    $('pct').textContent = (target * (1 - (1 - t) ** 3)).toFixed(1) + '%';
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  ['person_age', 'person_income', 'person_emp_length', 'loan_amnt', 'loan_int_rate', 'cb_person_cred_hist_length']
    .forEach(k => data[k] = Number(data[k]));
  data.loan_percent_income = Number(ratio().toFixed(2));

  reset();
  panel.className = 'loading';
  btn.disabled = true;
  btn.textContent = 'Checking…';
  $('verdict').textContent = 'Checking risk';
  $('detail').textContent = 'The first request can take a while if the server is waking up.';
  if (window.innerWidth <= 820) panel.scrollIntoView({ behavior: 'smooth' });

  try {
    const res = await fetch('/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const out = await res.json();
    const p = out.default_probability, high = out.default_prediction === 1;

    panel.className = high ? 'high' : 'low';
    $('arc').style.strokeDashoffset = 100 - p * 100;
    $('needle').style.transform = `rotate(${p * 180}deg)`;
    $('mark').style.transform = `rotate(${out.threshold * 180}deg)`;
    $('mark').style.opacity = 1;
    countUp(p * 100);
    $('verdict').textContent = out.Result;
    $('detail').textContent = `Probability of default is ${high ? 'at or above' : 'below'} the ${(out.threshold * 100).toFixed(1)}% threshold (yellow mark).`;
  } catch (err) {
    reset();
    $('verdict').textContent = 'Check failed';
    $('detail').textContent = `${err.message}. Check the server logs, then try again.`;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Check risk';
  }
});

updateRatio();
