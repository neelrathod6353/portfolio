const profileName = document.getElementById('profile-name');
const profileTitle = document.getElementById('profile-title');
const profileTagline = document.getElementById('profile-tagline');
const profileAbout = document.getElementById('profile-about');
const skillsList = document.getElementById('skills-list');
const projectsList = document.getElementById('projects-list');
const yearElement = document.getElementById('year');
const form = document.getElementById('contact-form');
const statusMessage = document.getElementById('form-status');

yearElement.textContent = new Date().getFullYear();

const renderPortfolio = (data) => {
  profileName.textContent = `Hi, I'm ${data.profile.name}`;
  profileTitle.textContent = data.profile.title;
  profileTagline.textContent = data.profile.tagline;
  profileAbout.textContent = data.profile.about;

  skillsList.innerHTML = data.skills
    .map((skill) => `<div class="card"><p>${skill}</p></div>`)
    .join('');

  projectsList.innerHTML = data.projects
    .map(
      (project) => `
      <article class="card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tag-list">
          ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </article>
    `
    )
    .join('');
};

const fetchPortfolio = async () => {
  try {
    const response = await fetch('/api/portfolio');
    const data = await response.json();
    renderPortfolio(data);
  } catch (error) {
    profileAbout.textContent = 'Unable to load portfolio data at this time.';
    console.error(error);
  }
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  statusMessage.textContent = 'Sending your message...';

  const payload = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (!response.ok) {
      statusMessage.textContent = result.errors
        ? result.errors.map((error) => error.msg).join(' ')
        : result.message;
      statusMessage.style.color = '#f87171';
      return;
    }

    statusMessage.textContent = result.message;
    statusMessage.style.color = '#86efac';
    form.reset();
  } catch (error) {
    statusMessage.textContent = 'Unable to send message. Please try again later.';
    statusMessage.style.color = '#f87171';
    console.error(error);
  }
});

fetchPortfolio();
