// 引入Vue,可以创建Vue实例
import Vue from 'vue'
// 引入App.vue组件，作为根组件
import App from './App.vue'

Vue.config.productionTip = false
// 创建Vue实例，将App.vue组件渲染到id为app的div元素中
new Vue({
  render: h => h(App),// 箭头函数的简写，渲染App.vue组件到index.html的div id为app的元素中
}).$mount('#app')
