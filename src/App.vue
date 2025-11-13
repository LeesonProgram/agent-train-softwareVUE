<template>
  <div id="app">
    <!-- 顶部标题栏 -->
    <AppHeader :title="appTitle" />
    
    <div class="main-container">
      <!-- 左侧菜单栏 -->
      <AppSidebar 
        :menu-items="menuItems" 
        :selected-menu-index="selectedMenuIndex"
        @select-menu-item="selectMenuItem"
      />
      
      <!-- 主内容区域 -->
      <AppContent 
        :selected-menu-item="selectedMenuItem"
        :selected-menu="selectedMenuIndex >= 0 ? menuItems[selectedMenuIndex] : null"
        :menu-items="menuItems"
        @select-sub-menu-item="selectSubMenuItem"
      />
    </div>
  </div>
</template>

<script>
import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'
import AppContent from './components/AppContent.vue'

export default {
  name: 'App',
  components: {
    AppHeader,
    AppSidebar,
    AppContent
  },
  // 提供数据
  data() {
    return {
      appTitle: '博弈对抗决策智能体训练平台',
      selectedMenuItem: null,
      selectedMenuIndex: -1,
      menuItems: [
        {
          title: '文件',
          icon: '📄',
          subItems: [
            { title: '新建实验项目', icon: '🆕' },
            { title: '打开已有项目', icon: '📂' },
            { title: '保存项目配置', icon: '💾' },
            { title: '导出数据 / 模型', icon: '📤' },
            { title: '退出系统', icon: '🚪' }
          ]
        },
        {
          title: '训练配置',
          icon: '⚙️',
          subItems: [
            { title: '场景配置', icon: '🎮' },
            { title: '算法配置', icon: '🧮' },
            { title: '数据接入', icon: '🔌' },
            { title: '资源分配', icon: '📊' }
          ]
        },
        {
          title: '训练管理',
          icon: '🏃‍♂️',
          subItems: [
            { title: '启动训练', icon: '▶️' },
            { title: '暂停 / 终止训练', icon: '⏸️' },
            { title: '断点续训', icon: '🔄' },
            { title: '查看训练监控', icon: '📈' }
          ]
        },
        {
          title: '性能分析',
          icon: '📋',
          subItems: [
            { title: '对局回放', icon: '🎬' },
            { title: '指标对比分析', icon: '📊' },
            { title: '生成分析报告', icon: '📑' }
          ]
        },
        {
          title: '系统设置',
          icon: '⚙️',
          subItems: [
            { title: '硬件适配', icon: '💻' },
            { title: '数据备份 / 恢复', icon: '🔄' },
            { title: '用户权限', icon: '🔒' }
          ]
        },
        {
          title: '帮助',
          icon: '❓',
          subItems: [
            { title: '使用教程', icon: '📚' },
            { title: '常见故障排查', icon: '🔍' },
            { title: '版本信息', icon: '🔖' }
          ]
        }
      ]
    }
  },
  // 提供处理逻辑函数
  methods: {
    selectMenuItem(menuIndex) {
      // 选择一级菜单
      this.selectedMenuIndex = menuIndex;
      this.selectedMenuItem = null; // 重置选中的子菜单项
    },
    selectSubMenuItem(menuItem, subItem) {
      // 选择二级菜单项
      this.selectedMenuItem = {
        menuItem,
        subMenuItem: subItem
      };
    }
  }
}
</script>

<style lang="less">
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  font-family: 'Microsoft YaHei', Arial, sans-serif;
  color: #333;
  background-color: #f5f5f5;
}

#app {
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 主容器样式 */
.main-container {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 动态内容样式 */
.dynamic-content {
  margin-top: 20px;
  padding: 20px;
  background-color: white;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
