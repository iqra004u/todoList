 function showForm() {
            const overlay = document.createElement('div');
            overlay.className = 'overlay';
            overlay.onclick = () => {
                overlay.remove();
                form.remove();
            };

            const form = document.createElement('div');
            form.className = 'popup-form';
            form.innerHTML = `
                <h3>Create New Todo</h3>
                <form id="user-form">
                    <label>Todo Title:</label>
                    <input id="title" type="text" placeholder="Enter todo title..." required>
                    
                    <label for="description">Description:</label>
                    <textarea id="desc" name="description" placeholder="Enter your description here..." required></textarea>
                    
                    <div class="button-group">
                        <button class="submit-btn" type="submit">Create Todo</button>
                        <button class="close-btn" type="button" onclick="closeForm()">Cancel</button>
                    </div>
                </form>
            `;

            document.body.appendChild(overlay);
            document.body.appendChild(form);

            const userform = form.querySelector('#user-form');
            userform.addEventListener('submit', function (e) {
                e.preventDefault();
                let titlec = form.querySelector('#title').value.trim();
                let descc = form.querySelector('#desc').value.trim();
                
                if (!titlec || !descc) {
                    alert("Please fill both fields.");
                    return;
                }

                // Get todos array or initialize as empty array
                let todos = JSON.parse(localStorage.getItem('todos')) || [];
                const newTodo = { 
                    id: Date.now(), // Add unique ID
                    title: titlec, 
                    desc: descc,
                    created: new Date().toISOString()
                };
                
                todos.push(newTodo);
                localStorage.setItem('todos', JSON.stringify(todos));
                
                // Refresh the entire todo list instead of just adding one
                loadTodos();
                
                overlay.remove();
                form.remove();
            });
        }

        function closeForm() {
            const overlay = document.querySelector('.overlay');
            const form = document.querySelector('.popup-form');
            overlay?.remove();
            form?.remove();
        }

        function loadTodos() {
            const container = document.getElementById('todo-container');
            container.innerHTML = ''; // Clear existing todos

            let todos = JSON.parse(localStorage.getItem('todos')) || [];
            
            if (todos.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <img src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3e8bee89-7dce-485f-be85-83bb9bef6f7b.png" alt="Empty todo list illustration showing a checklist with no items" />
                        <h3>No todos yet!</h3>
                        <p>Click "Add New Todo" to get started</p>
                    </div>
                `;
                return;
            }

            todos.forEach((todo, index) => {
                const todoItem = document.createElement('div');
                todoItem.className = 'todo-item';
                todoItem.textContent = todo.title;
                todoItem.dataset.index = index; // Store the index
                
                todoItem.addEventListener("click", function () {
                    showTodoDetails(index);
                });
                
                container.appendChild(todoItem);
            });
        }

        function showTodoDetails(index) {
            const todos = JSON.parse(localStorage.getItem('todos')) || [];
            
            if (index < 0 || index >= todos.length) {
                alert("Todo not found!");
                return;
            }

            const todo = todos[index];

            const back = document.createElement('div');
            back.className = 'bc';
            back.onclick = () => {
                back.remove();
                popup.remove();
            };

            const popup = document.createElement('div');
            popup.className = 'popup-form';
            popup.innerHTML = `
                <h2 class="center">Edit Todo</h2>
                <form id="todo-form">
                    <label>Todo Title:</label>
                    <input id="todo-title" type="text" value="${todo.title}" required>
                    
                    <label for="description">Description:</label>
                    <textarea id="todo-desc" name="description" required>${todo.desc}</textarea>
                    
                    <div class="button-group">
                        <button type="button" class="submit-btn" onclick="updateTodo(${index})">Save Changes</button>
                        <button class="close-btn" type="button" onclick="todoclose()">Cancel</button>
                        <button class="delete-btn" type="button" onclick="deleteTodo(${index})">Delete</button>
                    </div>
                </form>
            `;

            document.body.appendChild(back);
            document.body.appendChild(popup);
        }

        function updateTodo(index) {
            const todoform = document.querySelector('#todo-form');
            let updatedTitle = todoform.querySelector('#todo-title').value.trim();
            let updatedDesc = todoform.querySelector('#todo-desc').value.trim();

            if (!updatedTitle || !updatedDesc) {
                alert("Please fill both fields.");
                return;
            }

            let todos = JSON.parse(localStorage.getItem('todos')) || [];
            
            if (index >= 0 && index < todos.length) {
                todos[index].title = updatedTitle;
                todos[index].desc = updatedDesc;
                todos[index].updated = new Date().toISOString();
                localStorage.setItem('todos', JSON.stringify(todos));
                
                // Refresh the entire todo list to reflect changes
                loadTodos();
            }

            todoclose();
        }

        function todoclose() {
            const back = document.querySelector('.bc');
            const popup = document.querySelector('.popup-form');
            back?.remove();
            popup?.remove();
        }

        function deleteTodo(index) {
            if (confirm("Are you sure you want to delete this todo?")) {
                let todos = JSON.parse(localStorage.getItem('todos')) || [];
                
                if (index >= 0 && index < todos.length) {
                    todos.splice(index, 1);
                    localStorage.setItem('todos', JSON.stringify(todos));
                    
                    // Refresh the entire todo list
                    loadTodos();
                }
                
                todoclose();
            }
        }

        // Load todos when page loads
        window.addEventListener('DOMContentLoaded', () => {
            loadTodos();
        });

        // Optional: Clear localStorage for testing
        // localStorage.clear();
    