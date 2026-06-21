const toolbarContainer = document.querySelector('.toolbar-container');
const toolbarHandle = document.querySelector('.toolbar-handle');
const collapseButton = document.querySelector('.btn-collapse');
const editButton = document.querySelector('.btn-edit');
const saveButton = document.querySelector('.btn-save');
const exportButton = document.querySelector('.btn-export');
const themeSelect = document.querySelector('#theme-select');
const pageShell = document.querySelector('.page-shell');
const editableElements = Array.from(document.querySelectorAll('[data-editable]'));

let editing = false;
let currentElement = null;

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(themeSelect.value);
});

function enterEditMode() {
  editing = true;
  pageShell.classList.add('editing');
  editButton.classList.add('hidden');
  saveButton.classList.remove('hidden');
  editableElements.forEach((el) => {
    el.setAttribute('contenteditable', 'true');
    el.setAttribute('tabindex', '0');
    el.dataset.originalText = el.innerHTML;
    el.addEventListener('focus', onEditableFocus);
    el.addEventListener('blur', onEditableBlur);
  });
  document.body.style.cursor = 'text';
}

function exitEditMode() {
  editing = false;
  pageShell.classList.remove('editing');
  editButton.classList.remove('hidden');
  saveButton.classList.add('hidden');
  editableElements.forEach((el) => {
    el.removeAttribute('contenteditable');
    el.removeAttribute('tabindex');
    el.removeEventListener('focus', onEditableFocus);
    el.removeEventListener('blur', onEditableBlur);
    el.classList.remove('active-edit');
  });
  document.body.style.cursor = '';
  currentElement = null;
}

function onEditableFocus(event) {
  const target = event.currentTarget;
  currentElement = target;
  editableElements.forEach((el) => el.classList.remove('active-edit'));
  target.classList.add('active-edit');
}

function onEditableBlur(event) {
  const target = event.currentTarget;
  target.classList.remove('active-edit');
}

function saveChanges() {
  editableElements.forEach((el) => {
    if (el.innerHTML !== el.dataset.originalText) {
      el.dataset.originalText = el.innerHTML;
    }
  });
  exitEditMode();
}

function toggleToolbar() {
  toolbarContainer.classList.toggle('collapsed');
}

function hideToolbar() {
  toolbarContainer.classList.add('collapsed');
}

function showToolbar() {
  toolbarContainer.classList.remove('collapsed');
}

function applyTheme(theme) {
  document.body.classList.remove('theme-default', 'theme-midnight', 'theme-sunrise', 'theme-mint');
  if (theme && theme !== 'default') {
    document.body.classList.add(`theme-${theme}`);
  } else {
    document.body.classList.add('theme-default');
  }
}

function exportToPDF() {
  const originalToolbarDisplay = document.querySelector('.editor-toolbar').style.display;
  document.querySelector('.editor-toolbar').style.display = 'none';
  window.print();
  document.querySelector('.editor-toolbar').style.display = originalToolbarDisplay;
}

editButton.addEventListener('click', enterEditMode);
saveButton.addEventListener('click', saveChanges);
exportButton.addEventListener('click', exportToPDF);
themeSelect.addEventListener('change', (event) => applyTheme(event.target.value));
toolbarHandle.addEventListener('click', toggleToolbar);
collapseButton.addEventListener('click', hideToolbar);

document.addEventListener('keydown', (event) => {
  if (!editing) return;
  if (event.key === 'Escape') {
    editableElements.forEach((el) => {
      if (el.dataset.originalText != null) {
        el.innerHTML = el.dataset.originalText;
      }
    });
    exitEditMode();
  }
});

editableElements.forEach((el) => {
  el.addEventListener('keydown', (event) => {
    if (!editing) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      const selection = window.getSelection();
      if (selection) selection.removeAllRanges();
      el.blur();
    }
  });
});
