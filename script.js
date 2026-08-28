const repositoryList = document.querySelector('#repository-list');
const repositoryCount = document.querySelector('#repository-count');
const status = document.querySelector('#status');

const formatStars = (stars) => new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1
}).format(stars);

const formatDate = (date) => new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric'
}).format(new Date(`${date}T00:00:00`));

const createRepositoryItem = ({ repo, starred_at: starredAt }) => {
  const item = document.createElement('li');
  item.className = 'repository-item';
  item.innerHTML = `
    <div class="repository-main">
      <a class="repository-name" href="${repo.url}" target="_blank" rel="noreferrer">${repo.name}</a>
      <p>${repo.description}</p>
    </div>
    <div class="repository-meta">
      <span class="language"><span class="language-dot" aria-hidden="true"></span>${repo.language}</span>
      <span>${formatStars(repo.stars)} stars</span>
      <time datetime="${starredAt}">Starred ${formatDate(starredAt)}</time>
    </div>
  `;
  return item;
};

const renderRepositories = (repositories) => {
  repositoryList.replaceChildren(...repositories.map(createRepositoryItem));
  repositoryCount.textContent = `${repositories.length} saved`;
  status.hidden = true;
};

const showError = () => {
  status.textContent = 'The repository log could not be loaded. Please try again.';
  status.className = 'status error';
};

fetch('events.json')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    return response.json();
  })
  .then(renderRepositories)
  .catch(showError);