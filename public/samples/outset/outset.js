const field = document.querySelector('input'),
  statusText = document.querySelector('[role=status]'),
  initial = statusText.textContent;
field.addEventListener('change', () => {
  const date = field.valueAsDate;
  if (!date) {
    statusText.textContent = initial;
    return;
  }
  function before(days) {
    return new Date(date.getTime() - days * 86400000).toLocaleDateString('en-CA', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    });
  }
  statusText.textContent =
    before(7) + ' / Finish drafts. ' + before(3) + ' / Review links. ' + before(0) + ' / Publish.';
});
