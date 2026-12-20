<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">当前选中值：{{ JSON.stringify(value) }}</div>
      <div class="side-bar-demo">
        <t-side-bar
          v-model:value="value"
          class="side-bar-demo__bar"
          @change="onChange"
          @click="onClickItem"
        >
          <t-side-bar-item
            v-for="(item, index) in items"
            :key="item.value"
            :value="item.value"
            :label="item.label"
            :icon="iconMode ? item.icon : undefined"
            :badge-props="item.badgeProps"
            :disabled="disabledIndex === index"
          />
        </t-side-bar>
        <div class="side-bar-demo__content">
          <div v-for="item in items" :key="item.value" class="side-bar-demo__section">
            <div class="side-bar-demo__title">{{ item.label }} 内容区</div>
            <div class="side-bar-demo__desc">当前选中：{{ value }}</div>
          </div>
        </div>
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="侧边栏测试配置">
      <div class="pr7197-control-row">
        <label>选中值 {{ value }} <input v-model.number="value" type="range" min="0" max="3" /></label>
        <label><input v-model="iconMode" type="checkbox" /> 显示图标</label>
      </div>
      <div class="pr7197-control-row">
        <label>
          禁用项下标（-1 为不限制）
          <select v-model.number="disabledIndex">
            <option :value="-1">不限制</option>
            <option :value="0">0</option>
            <option :value="1">1</option>
            <option :value="2">2</option>
            <option :value="3">3</option>
          </select>
        </label>
      </div>
    </FloatingPanel>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const value = ref(1);
const iconMode = ref(false);
const disabledIndex = ref(-1);
const items = [
  { value: 0, label: '选项一', icon: 'app', badgeProps: {} },
  { value: 1, label: '选项二', icon: 'chat', badgeProps: { dot: true } },
  { value: 2, label: '选项三', icon: 'home', badgeProps: { count: 3 } },
  { value: 3, label: '选项四', icon: 'user', badgeProps: {} },
];
const { logs, log } = useTestLog();

const onChange = (val: string | number) => {
  log('change', val);
};

const onClickItem = (val: string | number, label: string) => {
  log('click', val, label);
};
</script>

<style lang="less" scoped>
.side-bar-demo {
  display: flex;
  height: 320px;
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;

  &__bar {
    width: 96px;
    flex-shrink: 0;
  }

  &__content {
    flex: 1;
    overflow: auto;
  }

  &__section {
    padding: 16px 12px;
    border-bottom: 1px solid #f0f0f0;
    min-height: 120px;
  }

  &__title {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 6px;
  }

  &__desc {
    font-size: 12px;
    color: #999;
  }
}
</style>