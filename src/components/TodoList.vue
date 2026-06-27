<script setup>
import { computed, ref } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const newTodoText = ref('')

// Получаем данные из Vuex
const todos = computed(() => store.state.todos.todos)

// Функции для вызова действий (actions)
const addTodo = () => {
  if (newTodoText.value.trim()) {
    store.dispatch('todos/addTodo', newTodoText.value)
    newTodoText.value = ''
  }
}

const removeTodo = (id) => {
  store.dispatch('todos/removeTodo', id)
}

const toggleTodo = (id) => {
  store.dispatch('todos/toggleTodo', id)
}
</script>

<template>
  <div class="todo-app">
    <h1>Мой список дел (Vuex)</h1>
    
    <!-- Поле ввода -->
    <div class="input-group">
      <input 
        v-model="newTodoText" 
        @keyup.enter="addTodo"
        placeholder="Введите задачу..."
        type="text"
      />
      <button @click="addTodo">Добавить</button>
    </div>

    <!-- Список задач -->
    <ul class="todo-list">
      <li v-for="todo in todos" :key="todo.id" :class="{ done: todo.done }">
        <span @click="toggleTodo(todo.id)" class="todo-text">
          {{ todo.text }}
        </span>
        <button @click="removeTodo(todo.id)" class="delete-btn">×</button>
      </li>
    </ul>

    <!-- Небольшая статистика (используем геттер) -->
    <div class="stats">
      Всего: {{ todos.length }} | 
      Выполнено: {{ store.getters['todos/doneTodos'].length }}
    </div>
  </div>
</template>

<style scoped>
.todo-app { max-width: 400px; margin: 20px auto; font-family: sans-serif; }
.input-group { display: flex; gap: 10px; margin-bottom: 20px; }
.input-group input { flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
.input-group button { padding: 8px 16px; background: #42b983; color: white; border: none; border-radius: 4px; cursor: pointer; }
.todo-list { list-style: none; padding: 0; }
.todo-list li { display: flex; justify-content: space-between; padding: 10px; border-bottom: 1px solid #eee; cursor: pointer; }
.todo-list li.done .todo-text { text-decoration: line-through; color: #888; }
.delete-btn { background: none; border: none; color: #ff6b6b; font-size: 18px; cursor: pointer; }
.stats { margin-top: 20px; font-size: 14px; color: #666; }
</style>