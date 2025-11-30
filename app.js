// app.js — simple interactive behavior for demo app
document.addEventListener('DOMContentLoaded', function(){
  const roleBtns = document.querySelectorAll('.role-btn');
  const roleTitle = document.getElementById('role-title');
  const roleContent = document.getElementById('role-content');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const closeModal = document.getElementById('closeModal');

  function showRole(role){
    roleTitle.textContent = "You're viewing: " + role[0].toUpperCase() + role.slice(1);
    // Simple role-based content (demo)
    if(role === 'survivor'){
      roleContent.innerHTML = `
        <h3>For Survivors</h3>
        <p>Confidential resources, safety planning, ways to contact counsellors and legal advisors. Use a pseudonym if you need privacy.</p>
        <ul>
          <li>Quick safety checklist</li>
          <li>How to document abuse</li>
          <li>Local shelter &amp; emergency contacts</li>
        </ul>
        <p><em>Tip:</em> Use the emergency button if you are in danger.</p>
      `;
    } else if(role === 'counsellor'){
      roleContent.innerHTML = `
        <h3>For Counsellors</h3>
        <p>Tools for intake, progress notes, safe messaging and referral tracking. Always obtain consent before storing personal data.</p>
        <button id="mockChatBtn">Open Mock Counselling Chat</button>
      `;
      // attach chat button behavior
      setTimeout(()=> {
        const b = document.getElementById('mockChatBtn');
        if(b) b.addEventListener('click', ()=> openModal('<h3>Mock Counselling Chat</h3><p>This is a placeholder for a secure chat implementation.</p>'));
      }, 10);
    } else if(role === 'legal'){
      roleContent.innerHTML = `
        <h3>For Legal Advisors</h3>
        <p>Update legal templates, guidance for protective orders, and a directory of pro-bono resources. Include jurisdiction-specific steps.</p>
        <button id="addTemplateBtn">Add Legal Template (demo)</button>
      `;
      setTimeout(()=> {
        const b = document.getElementById('addTemplateBtn');
        if(b) b.addEventListener('click', ()=> openModal('<h3>Add Template</h3><p>Demo: Legal template editor would appear here for admins and legal advisors.</p>'));
      }, 10);
    } else if(role === 'admin'){
      roleContent.innerHTML = `
        <h3>For Admin</h3>
        <p>Manage content, users, and data security settings. Implement role-based access control in the backend and audit logs for safety.</p>
        <ul><li>Manage users</li><li>View anonymized usage stats</li><li>Configure helplines</li></ul>
      `;
    } else {
      roleContent.innerHTML = '<p>Public information about the service.</p>';
    }
  }

  roleBtns.forEach(b => {
    b.addEventListener('click', ()=> showRole(b.dataset.role));
  });

  // Emergency button behavior (demo shows instructions)
  document.getElementById('emergencyBtn').addEventListener('click', function(){
    openModal('<h3>Emergency Help</h3><p>If you are in immediate danger call the local emergency services. If you are in India: dial 112. <br/>Other emergency numbers should be stored here for your country.</p>');
  });

  document.getElementById('safetyPlanBtn').addEventListener('click', function(){
    openModal('<h3>Quick Safety Plan</h3><ol><li>Identify a safe room or exit</li><li>Keep phone &amp; important documents accessible</li><li>Have a bag ready with essentials</li><li>Share a code word with a trusted friend</li></ol>');
  });

  document.getElementById('connectBtn').addEventListener('click', function(){
    openModal('<h3>Connect to Counselling</h3><p>This demo opens a placeholder for secure chat or call scheduling. In production, integrate verified counsellors and confidentiality measures.</p>');
  });

  // Simple accordion toggles
  document.querySelectorAll('.open-accordion').forEach(btn => {
    btn.addEventListener('click', ()=> {
      const target = document.getElementById(btn.dataset.target);
      if(target) target.style.display = (target.style.display === 'block') ? 'none' : 'block';
    });
  });

  // Contact form demo (no backend)
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    // In production: send via secure POST to backend, avoid storing PII in plaintext.
    const role = document.getElementById('contactRole').value;
    const name = document.getElementById('name').value || 'Anonymous';
    const message = document.getElementById('message').value;
    formMessage.textContent = `Message sent (demo): role=${role}, from=${name}. A counsellor or admin would respond in a production system.`;
    contactForm.reset();
  });
  document.getElementById('clearBtn').addEventListener('click', ()=> {
    contactForm.reset();
    formMessage.textContent = '';
  });

  // modal helpers
  function openModal(html){
    modalBody.innerHTML = html;
    modal.setAttribute('aria-hidden','false');
  }
  closeModal.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
  modal.addEventListener('click', (e)=> {
    if(e.target === modal) modal.setAttribute('aria-hidden','true');
  });

  // initialize to public view
  showRole('public');
});
