<template>
  <teleport to="body">
    <div class="pr7197-floating" :class="{ 'is-open': open }">
      <button type="button" class="pr7197-floating__toggle" @click="open = !open">
        {{ open ? '收起控制面板' : '打开测试控制面板' }}
      </button>
      <div v-if="open" class="pr7197-floating__panel">
        <div class="pr7197-floating__title">{{ title }}</div>
        <div class="pr7197-floating__content">
          <slot />
        </div>
      </div>
    </div>
  </teleport>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

withDefaults(
  defineProps<{
    title?: string;
  }>(),
  { title: '测试数据 / 配置' },
);

const open = ref(false);
</script>