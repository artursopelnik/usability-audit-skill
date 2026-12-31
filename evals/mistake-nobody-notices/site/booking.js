const form = document.querySelector('#booking');
const button = form.querySelector('button');
const message = form.querySelector('[role="status"]');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  message.textContent = 'One moment...';
  try {
    const answer = await fetch('/api/bookings', { method: 'POST', body: new FormData(form) });
    if (!answer.ok) throw new Error(String(answer.status));
    form.reset();
    message.textContent = 'Your trial lesson is booked. We look forward to seeing you!';
  } catch {
    message.textContent = 'That did not work, and nothing was booked. Your entries are still there. Please try again, or call (555) 555-010142.';
  }
  button.disabled = false;
});
