<template>
  <aside class="sidebar">
    <nav class="menu">
      <div 
        v-for="(menuItem, index) in menuItems" 
        :key="index" 
        class="menu-item"
        :class="{ 'active': selectedMenuIndex === index }"
        @click="selectMenuItem(index)"
      >
        <span class="menu-icon">{{ menuItem.icon }}</span>
        <span class="menu-text">{{ menuItem.title }}</span>
      </div>
    </nav>
  </aside>
</template>

<script>
export default {
  name: 'AppSidebar',
  props: {
    menuItems: {
      type: Array,
      required: true
    },
    selectedMenuIndex: {
      type: Number,
      default: -1
    }
  },
  methods: {
    selectMenuItem(menuIndex) {
      this.$emit('select-menu-item', menuIndex);
    }
  }
}
</script>

<style scoped lang="less">
.sidebar {
  width: 240px;
  background-color: #2c3e50;
  color: white;
  overflow-y: auto;
  border-right: 1px solid #34495e;
  height: 100%;
}

.menu {
  padding: 10px 0;
}

.menu-item {
  padding: 12px 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background-color 0.3s;
  user-select: none;
  gap: 10px;
}

.menu-item:hover {
  background-color: #34495e;
}

.menu-item.active {
  background-color: #1e3a5f;
  border-left: 4px solid #3498db;
}

.menu-icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
}

.menu-text {
  font-size: 14px;
}
</style>