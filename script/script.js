const terminal = document.getElementById('terminal');
const output = document.getElementById('output');
const input = document.getElementById('command-input');
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
});

terminal.addEventListener('click', () => {
    input.focus();
});

// Simple dictionary of commands
const directories = {
  projects: "#projects",
  about: "#about",
  contact: "#contact"
};

const commands = {
	help: `Available commands: help, whoami, ls, clear, cd <${Object.keys(directories).join('|')}>`,
    whoami: 'Jhanns Bernard (Ayreej17) — CS student & aspiring developer.',
    ls: 'about.html   projects/   contact.txt'
};


function printLine(text) {
  const p = document.createElement('p');
  p.textContent = text;
  output.appendChild(p);
  terminal.scrollTop = terminal.scrollHeight;
}

function changeDirectory(target) {
	if (!target) {
	  printLine("cd <about|projects|contact>");
	  return;
	}

  const page = directories[target];
  if (page) {
    printLine(`changed directory: ${target}`)
    document.querySelector(page).scrollIntoView({ behavior: 'smooth' });
  }
  else {
    printLine(`cd: ${target}: No such directory`);
  }

};

input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;

    const cmd = input.value.trim().toLowerCase();
    input.value = ''; // clear the input

    // Print the command you just typed
    const echo = document.createElement('p');
    echo.innerHTML = `<span class="prompt">~/home $</span> ${cmd}`;
    output.appendChild(echo);

    if (cmd === 'clear' || cmd === "c") {
        output.innerHTML = '';
        return;
    }

  if (cmd === 'cd' || cmd.startsWith('cd ')) {
    const target = cmd.split(' ')[1];
      changeDirectory(target);
  }
  else if (commands[cmd]) {
    printLine(commands[cmd]);
  }
  else if (cmd !== ''){
    printLine(`command not found: ${cmd} type help`);
  }

    // Keep scrolled to the bottom
	// input.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
	terminal.scrollTop = terminal.scrollHeight;
});
