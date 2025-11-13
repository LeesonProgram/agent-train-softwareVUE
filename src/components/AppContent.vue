<template>
  <main class="content">
    <!-- 如果已选择二级菜单项，显示具体内容 -->
    <div v-if="selectedMenuItem" class="content-header">
      <h2>{{ selectedMenuItem.menuItem.title }} > {{ selectedMenuItem.subMenuItem.title }}</h2>
    </div>
    <!-- 如果已选择一级菜单，显示二级菜单网格 -->
    <div v-else-if="selectedMenu" class="content-header">
      <h2>{{ selectedMenu.title }}</h2>
    </div>
    <!-- 否则显示占位提示 -->
    <div v-else class="content-placeholder">
      <p>请从左侧选择一个功能模块</p>
    </div>
    
    <div class="content-body">
      <!-- 二级菜单网格布局 -->
      <div v-if="selectedMenu && !selectedMenuItem" class="submenu-grid">
        <div 
          v-for="(subItem, index) in selectedMenu.subItems" 
          :key="index"
          class="submenu-card"
          @click="selectSubMenuItem(selectedMenu, subItem)"
        >
          <div class="submenu-icon">{{ subItem.icon }}</div>
          <div class="submenu-title">{{ subItem.title }}</div>
        </div>
      </div>
      
      <!-- 具体内容区域 -->
      <div v-else-if="selectedMenuItem" class="module-content">
        <div class="module-info">
          <p>当前选中模块: {{ selectedMenuItem.menuItem.title }} > {{ selectedMenuItem.subMenuItem.title }}</p>
          <p class="module-description">这里将显示该功能模块的具体内容...</p>
        </div>
      </div>
      
      <slot></slot>
    </div>
  </main>
</template>

<script>
export default {
  name: 'AppContent',
  props: {
    selectedMenuItem: {
      type: Object,
      default: null
    },
    selectedMenu: {
      type: Object,
      default: null
    },
    menuItems: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    selectSubMenuItem(menuItem, subItem) {
      this.$emit('select-sub-menu-item', menuItem, subItem);
    }
  }
}
</script>

<style scoped lang="less">
.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #f5f5f5;
  height: 100%;
}

.content-header {
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ddd;
}

.content-header h2 {
  color: #2c3e50;
  font-size: 24px;
  font-weight: 600;
}

.content-placeholder {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60vh;
  color: #999;
  font-size: 18px;
}

.content-body {
  min-height: 500px;
}

/* 二级菜单网格布局 */
.submenu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.submenu-card {
  background-color: white;
  border-radius: 8px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
}

.submenu-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  border-color: #3498db;
}

.submenu-icon {
  font-size: 48px;
  margin-bottom: 15px;
  color: #3498db;
}

.submenu-title {
  font-size: 16px;
  font-weight: 500;
  color: #2c3e50;
}

/* 模块内容区域 */
.module-content {
  background-color: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.module-info {
  line-height: 1.8;
}

.module-info p {
  margin-bottom: 15px;
  color: #555;
}

.module-description {
  font-style: italic;
  color: #777;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .submenu-grid {
    grid-template-columns: 1fr;
  }
}
</style>