class TodoApp {
    constructor() {
        // Initialisation des données depuis le localStorage
        this.todos = JSON.parse(localStorage.getItem('todos')) || [];
        this.filter = 'all';
        
        // Sélecteurs DOM
        this.form = document.getElementById('todo-form');
        this.input = document.getElementById('todo-input');
        this.list = document.getElementById('todo-list');
        this.themeBtn = document.getElementById('theme-toggle');
        this.filterBtns = document.querySelectorAll('.filter-btn');

        this.init();
    }

    init() {
        // Event Listeners
        this.form.addEventListener('submit', (e) => this.addTodo(e));
        this.themeBtn.addEventListener('click', () => this.toggleTheme());
        
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filter = e.target.dataset.filter;
                this.updateFilterUI(e.target);
                this.render();
            });
        });

        this.render();
    }

    // --- LOGIQUE DE DONNÉES ---

    addTodo(e) {
        e.preventDefault();
        const text = this.input.value.trim();
        if (!text) return;

        const newTodo = {
            id: Date.now(),
            text: text,
            completed: false
        };

        this.todos.push(newTodo);
        this.saveAndRender();
        this.input.value = '';
    }

    toggleTodo(id) {
        this.todos = this.todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.saveAndRender();
    }

    deleteTodo(id) {
        // Animation de sortie avant suppression réelle
        const element = document.querySelector(`[data-id="${id}"]`);
        element.style.transform = "translateX(20px)";
        element.style.opacity = "0";
        
        setTimeout(() => {
            this.todos = this.todos.filter(todo => todo.id !== id);
            this.saveAndRender();
        }, 300);
    }

    // --- PERSISTANCE & UI ---

    saveAndRender() {
        // Sauvegarde dans le localStorage (clé 'todos')
        localStorage.setItem('todos', JSON.stringify(this.todos));
        this.render();
    }

    toggleTheme() {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        this.themeBtn.innerHTML = isDark ? '<span>☀️</span>' : '<span>🌙</span>';
    }

    updateFilterUI(activeBtn) {
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    render() {
        this.list.innerHTML = '';

        const filteredTodos = this.todos.filter(todo => {
            if (this.filter === 'active') return !todo.completed;
            if (this.filter === 'completed') return todo.completed;
            return true;
        });

        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.setAttribute('data-id', todo.id);
            
            li.innerHTML = `
                <input type="checkbox" ${todo.completed ? 'checked' : ''}>
                <span>${todo.text}</span>
                <button class="delete-btn">Supprimer</button>
            `;

            // Events internes
            li.querySelector('input').addEventListener('change', () => this.toggleTodo(todo.id));
            li.querySelector('.delete-btn').addEventListener('click', () => this.deleteTodo(todo.id));

            this.list.appendChild(li);
        });
    }
}

// Lancement de l'application
new TodoApp();