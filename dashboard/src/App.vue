<template>
  <el-container class="h-screen">
    <el-aside width="200px" class="bg-gray-800 text-white">
      <el-menu
        background-color="#1f2937"
        text-color="#fff"
        active-text-color="#4ade80"
        router
      >
        <el-menu-item index="/">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/chat">
          <el-icon><ChatDotRound /></el-icon>
          <span>对话</span>
        </el-menu-item>
        <el-menu-item index="/skills">
          <el-icon><Tools /></el-icon>
          <span>技能</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-main>
      <router-view />
    </el-main>
  </el-container>
</template>
<script setup>
import { HomeFilled, ChatDotRound, Tools } from '@element-plus/icons-vue'
</script>
<style>
html, body, #app {
  height: 100%;
  margin: 0;
}
.el-main {
  padding: 0;
}
</style>