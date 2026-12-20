<template>
  <div class="pr7197-overview">
    <div class="pr7197-overview__header">
      <div class="pr7197-overview__title">PR #7197 注入 Key 重构测试</div>
      <div class="pr7197-overview__desc">
        共 {{ features.length }} 个测试功能，顺序与 PR 介绍的测试清单一致。点击任意一项进入对应测试页面；每个页面底部可切换到上一个 / 下一个功能。
      </div>
    </div>

    <div class="pr7197-overview__list">
      <div
        v-for="(item, index) in features"
        :key="item.id"
        class="pr7197-overview__item"
        @click="go(item.id)"
      >
        <div class="pr7197-overview__item-head">
          <span class="pr7197-overview__index">{{ index + 1 }}</span>
          <span class="pr7197-overview__id">{{ item.id }}</span>
          <span class="pr7197-overview__comp">{{ item.component }}</span>
        </div>
        <div class="pr7197-overview__feature">{{ item.feature }}</div>
        <div class="pr7197-overview__method">{{ item.method }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router';
import { features } from './features';
import './styles.less';

const router = useRouter();

const go = (id: string) => {
  router.push({ name: `pr7197-${id}` });
};
</script>