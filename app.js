const $ = (id) => document.getElementById(id);
const fields = ['energy', 'protein', 'fat', 'carbs', 'fiber'];
const formatDate = (value) => {
  if (!value) return 'Belum ditentukan';
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
};
const setDeadlineDefault = () => {
  const next = new Date(Date.now() + 24 * 60 * 60 * 1000);
  next.setMinutes(next.getMinutes() - next.getTimezoneOffset());
  $('deadline').value = next.toISOString().slice(0, 16);
};
const updateLabel = () => {
  fields.forEach((field) => {
    const unit = field === 'energy' ? 'kkal' : 'g';
    $(`label-${field}`).innerHTML = `${$(field).value || 0} <small>${unit}</small>`;
  });
  $('label-deadline').textContent = formatDate($('deadline').value);
  $('label-portion').textContent = document.querySelector('input[name="portion"]:checked').value;
  const total = Math.max(1, Math.floor(Number($('quantity').value) || 1));
  $('quantity').value = total;
  $('label-count').textContent = `${total} label${total > 1 ? '' : ''}`;
};
setDeadlineDefault();
updateLabel();
$('today').textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
$('nutrition-form').addEventListener('submit', (event) => { event.preventDefault(); updateLabel(); });
document.querySelectorAll('#nutrition-form input').forEach((input) => input.addEventListener('input', updateLabel));
document.querySelectorAll('input[name="portion"]').forEach((input) => input.addEventListener('change', updateLabel));
const removePrintCopies = () => document.querySelectorAll('.print-copy').forEach((label) => label.remove());
  $('print-button').addEventListener('click', () => { updateLabel(); const stage = document.querySelector('.label-stage'); const original = $('label-preview'); removePrintCopies(); const count = Math.max(1, Math.floor(Number($('quantity').value) || 1)); for (let i = 1; i < count; i += 1) { const copy = original.cloneNode(true); copy.id = ''; copy.classList.add('print-copy'); stage.append(copy); } window.print(); });
window.addEventListener('afterprint', removePrintCopies);
