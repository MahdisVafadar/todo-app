const form = document.querySelector('#form');
const input = document.querySelector('#input');
const list = document.querySelector('#list');
const statusText = document.querySelector('#status');
const filterButtons = document.querySelectorAll('[data-filter]');

// Load saved tasks, or start with an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'all';

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Draw the list from the tasks array
function render() {
  list.innerHTML = '';
  const visible = tasks.filter(task =>
    filter === 'all' || (filter === 'done') === task.done
  );

  visible.forEach(task => {
    const item = document.createElement('li');
    item.classList.toggle('done', task.done);

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('aria-label', 'Mark as done');
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      update();
    });

    const text = document.createElement('span');
    text.textContent = task.title; // textContent prevents HTML injection

    const remove = document.createElement('button');
    remove.textContent = 'Delete';
    remove.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      update();
    });

    item.append(checkbox, text, remove);
    list.append(item);
  });

  const left = tasks.filter(task => !task.done).length;
  statusText.textContent = `Open tasks: ${left}`;
}

function update() {
  save();
  render();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks.push({ id: Date.now(), title, done: false });
  input.value = '';
  update();
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    filterButtons.forEach(b => b.classList.toggle('active', b === button));
    render();
  });
});

render();
