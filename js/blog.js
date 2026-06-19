function validateAndSubscribe(form) {
  const email = document.getElementById('newsletterEmail').value.trim();
  const gmailRegex = /^[a-z0-9._%+-]+@gmail\.com$/i;
  if (!gmailRegex.test(email)) {
    alert('Please enter only Gmail address');
    return;
  }
  alert('Thank you for subscribing!');
}
