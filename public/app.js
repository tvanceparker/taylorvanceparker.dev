'use strict';
const clock = document.getElementById('utc-clock');
function updateClock() {
  clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'UTC', hour12: false }) + ' UTC';
}
updateClock();
setInterval(updateClock, 1000);
document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('terminal-form');
const input = document.getElementById('command');
const output = document.getElementById('terminal-output');
const commands = {
  help: 'Available commands:\n  about   A little introduction\n  stack   What runs this website\n  deploy  How a change goes live\n  date    Current UTC time\n  hello   Say hello\n  clear   Clear this terminal',
  about: 'Hi, I’m Taylor. This is my personal workbench on the web.\nBuilding things, learning as I go, and seeing what happens next.',
  stack: 'Ubuntu 24.04 / DigitalOcean\nDocker Compose + Caddy / HTTPS\nHTML + CSS + JavaScript\nGitHub Actions / automated uploads',
  deploy: 'Edit locally → commit → push to main\nGitHub Actions → restricted SSH upload → Caddy\nNo container restart needed.',
  hello: 'Hello, fellow curious human. Glad you found this little server.'
};
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const raw = input.value.trim();
  if (!raw) return;
  input.value = '';
  const command = raw.toLowerCase();
  if (command === 'clear') {
    output.replaceChildren();
  } else {
    const line = document.createElement('p');
    const prompt = document.createElement('span');
    prompt.className = 'terminal-command';
    prompt.textContent = '$ ' + raw + '\n';
    line.append(prompt, document.createTextNode(command === 'date' ? new Date().toUTCString() : commands[command] || 'Unknown command. Type help for the available commands.'));
    output.append(line);
    while (output.children.length > 30) output.firstElementChild.remove();
  }
  output.scrollTop = output.scrollHeight;
  input.focus();
});
