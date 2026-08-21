/* Send us a name — frontend-only submit.
   No network request, no storage, nothing leaves this page. Swaps the form
   for a confirmation panel so the flow reads end to end; that's the entire
   scope of this prototype. */
(function () {
  var form = document.getElementById('mqnomForm');
  if (!form) return;
  var confirmPanel = document.getElementById('mqnomConfirm');
  var nameInput = document.getElementById('mqnomName');
  var confirmName = document.getElementById('mqnomConfirmName');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var val = (nameInput && nameInput.value.trim()) || 'This name';
    if (confirmName) confirmName.textContent = val;
    form.style.display = 'none';
    confirmPanel.classList.add('mqnom-show');
    confirmPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
