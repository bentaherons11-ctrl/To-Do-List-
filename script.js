const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const modeToggleBtn = document.getElementById('mode-toggle-btn');
const body = document.body;

// ----------------------------------------------------
// 1. GESTION DU MODE SOMBRE/CLAIR (DARK/LIGHT MODE)
// ----------------------------------------------------

function enableDarkMode() {
    body.classList.add('dark-mode');
    // Change l'icône : Soleil (mode sombre actif, donc on propose le mode clair)
    modeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'dark');
}

function disableDarkMode() {
    body.classList.remove('dark-mode');
    // Change l'icône : Lune (mode clair actif, donc on propose le mode sombre)
    modeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', 'light');
}

function toggleMode() {
    if (body.classList.contains('dark-mode')) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
}

// Fonction pour charger la préférence de thème au démarrage
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light'; 
    if (savedTheme === 'dark') {
        enableDarkMode();
    } else {
        disableDarkMode();
    }
}

modeToggleBtn.addEventListener('click', toggleMode);
document.addEventListener('DOMContentLoaded', loadTheme); 


// ----------------------------------------------------
// 2. GESTION DE LA SAUVEGARDE LOCALE (LOCAL STORAGE)
// ----------------------------------------------------

function saveTasks() {
    const tasks = [];
    taskList.querySelectorAll('li').forEach(listItem => {
        tasks.push({
            text: listItem.querySelector('.task-text').textContent,
            completed: listItem.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (savedTasks) {
        savedTasks.forEach(task => {
            createNewTask(task.text, task.completed);
        });
    }
}

// ----------------------------------------------------
// 3. LOGIQUE DES TÂCHES (AJOUT, SUPPRESSION, MODIFICATION)
// ----------------------------------------------------

function createNewTask(text, isCompleted = false) {
    const listItem = document.createElement('li');
    if (isCompleted) {
        listItem.classList.add('completed');
    }

    const taskContent = document.createElement('div');
    taskContent.classList.add('task-content');

    // Checkbox (Complétion)
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = isCompleted;
    checkbox.addEventListener('change', () => {
        listItem.classList.toggle('completed', checkbox.checked);
        saveTasks(); // Sauvegarder après changement de statut
    });

    // Texte de la tâche
    const taskText = document.createElement('span');
    taskText.classList.add('task-text');
    taskText.textContent = text;

    taskContent.appendChild(checkbox);
    taskContent.appendChild(taskText);

    // Section des actions (Edit/Delete)
    const taskActions = document.createElement('div');
    taskActions.classList.add('task-actions');

    // Bouton Modifier
    const editBtn = document.createElement('button');
    editBtn.classList.add('edit-btn');
    editBtn.innerHTML = '<i class="fas fa-pencil-alt"></i>'; 
    editBtn.onclick = () => editTask(taskText); 

    // Bouton Supprimer
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';
    deleteBtn.onclick = () => {
        taskList.removeChild(listItem);
        saveTasks(); // Sauvegarder après suppression
    };

    taskActions.appendChild(editBtn);
    taskActions.appendChild(deleteBtn);

    // Assemblage final
    listItem.appendChild(taskContent);
    listItem.appendChild(taskActions);
    taskList.appendChild(listItem);
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    createNewTask(taskText);
    taskInput.value = ''; 
    saveTasks(); // Sauvegarder après ajout
}

function editTask(taskTextElement) {
    const newText = prompt("Enter new task text:", taskTextElement.textContent);
    
    if (newText !== null && newText.trim() !== "") {
        taskTextElement.textContent = newText.trim();
        saveTasks(); // Sauvegarder après modification
    }
}


// Écouteurs d'événements principaux
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Charger les tâches au démarrage de l'application
document.addEventListener('DOMContentLoaded', loadTasks);