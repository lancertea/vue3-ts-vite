import { createStore } from 'vuex'
import login from './login/login'

const store = createStore({
  state() {
    return {
      name: 'coderwhy',
      age: 18,
    }
  },
  mutations: {},
  getters: {},
  actions: {},
  modules: {
    login,
  },
})

export default store
