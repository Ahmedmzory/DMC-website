document.getElementById('year').textContent = new Date().getFullYear();

const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
menuBtn.addEventListener('click', () => mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => mainNav.classList.remove('open')));

const demoCertificates = {
  "DMF-FA-2026-0001-ABCX": {
    name: "AHMED NABEEL ABDULRAHMAN",
    course: "Basic First Aid for Mountaineering and Hiking",
    date: "25 June 2026",
    status: "Valid"
  }
};

document.getElementById('verifyBtn').addEventListener('click', verifyCertificate);
document.getElementById('certificateId').addEventListener('keydown', e => {
  if (e.key === 'Enter') verifyCertificate();
});

function verifyCertificate() {
  const input = document.getElementById('certificateId');
  const result = document.getElementById('verifyResult');
  const id = input.value.trim().toUpperCase();

  if (!id) {
    result.className = 'verify-result error';
    result.innerHTML = '<strong>Please enter a certificate ID.</strong>';
    return;
  }

  const certificate = demoCertificates[id];

  if (certificate) {
    result.className = 'verify-result success';
    result.innerHTML = `
      <strong>Certificate verified</strong><br>
      Name: ${certificate.name}<br>
      Course: ${certificate.course}<br>
      Date: ${certificate.date}<br>
      Status: ${certificate.status}
    `;
  } else {
    result.className = 'verify-result error';
    result.innerHTML = '<strong>No certificate found.</strong><br>Please check the code and try again.';
  }
}
