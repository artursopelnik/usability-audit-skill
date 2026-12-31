const form = document.querySelector('#booking');
const button = form.querySelector('button');
const status = form.querySelector('[role="status"]');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  button.textContent = 'Booking...';
  try {
    await fetch('/api/bookings', { method: 'POST', body: new FormData(form) });
    form.reset();
    button.textContent = 'Booked';
    status.textContent = 'Thank you. We confirm your day by email within one working day.';
  } catch {}
});
