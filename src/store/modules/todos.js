// Начальные данные (список задач)
const state = {
  todos: [
    { id: 1, text: 'Пройди курс Vuex', done: false },
    { id: 2, text: 'Сделай проект', done: false }
  ]
}

// Синхронные изменения (только здесь меняем state)
const mutations = {
  ADD_TODO(state, newTodo) {
    state.todos.push(newTodo)
  },
  REMOVE_TODO(state, id) {
    state.todos = state.todos.filter(t => t.id !== id)
  },
  TOGGLE_TODO(state, id) {
    const todo = state.todos.find(t => t.id === id)
    if (todo) todo.done = !todo.done
  }
}

// Асинхронные действия (вызываем мутации)
const actions = {
  addTodo({ commit }, text) {
    const newTodo = {
      id: Date.now(),
      text: text,
      done: false
    }
    commit('ADD_TODO', newTodo)
  },
  removeTodo({ commit }, id) {
    commit('REMOVE_TODO', id)
  },
  toggleTodo({ commit }, id) {
    commit('TOGGLE_TODO', id)
  }
}

// Вычисляемые данные (например, только активные задачи)
const getters = {
  activeTodos: (state) => state.todos.filter(t => !t.done),
  doneTodos: (state) => state.todos.filter(t => t.done)
}

// Экспортируем модуль с пространством имен (чтобы обращаться как todos/addTodo)
export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}