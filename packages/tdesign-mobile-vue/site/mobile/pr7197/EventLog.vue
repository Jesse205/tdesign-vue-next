<template>
  <div class="pr7197-log">
    <div class="pr7197-log__title">事件 / 状态日志</div>
    <div v-if="!logs.length" class="pr7197-log__empty">暂无日志，操作上方组件后将在此显示回调参数和状态</div>
    <div v-for="(line, index) in logs.slice(-12).reverse()" :key="index" class="pr7197-log__line">
      {{ line }}
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  logs: string[];
}>();
</script>