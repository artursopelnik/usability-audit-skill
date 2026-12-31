const form = document.querySelector('#reminder');
const button = form.querySelector('button');
const status = form.querySelector('[role="status"]');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  status.textContent = 'One moment...';
  try {
    const answer = await fetch('/api/reminders', { method: 'POST', body: new FormData(form) });
    if (!answer.ok) throw new Error(String(answer.status));
    form.reset();
    status.textContent = 'Done. We write to you when the next service is due.';
  } catch {
    status.textContent = 'That did not work, and nothing was saved. Your email is still in the field. Please try again, or call (555) 555-010142.';
  }
  button.disabled = false;
});
