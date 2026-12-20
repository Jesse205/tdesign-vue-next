<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">
        当前值：{{ JSON.stringify(value) }} / theme={{ theme }} / shape={{ shape }} / split={{ split }} / 数量={{ count }}
      </div>
      <t-tab-bar
        :key="tabKey"
        v-model:value="value"
        :theme="theme"
        :shape="shape"
        :split="split"
        :fixed="false"
        :placeholder="false"
        @change="onChange"
      >
        <t-tab-bar-item
          v-for="item in visibleItems"
          :key="item.key"
          :value="autoValue ? undefined : item.value"
          :badge-props="showBadge ? item.badgeProps : undefined"
          :sub-tab-bar="subTabBar && item.key === 'user' ? subMenu : undefined"
        >
          <template #icon>
            <TIcon v-if="showIcon && item.icon" :name="item.icon" size="22px" />
          </template>
          {{ item.label }}
        </t-tab-bar-item>
      </t-tab-bar>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="标签栏测试配置">
      <div class="pr7197-control-row">
        <label>数量 {{ count }} <input v-model.number="count" type="range" min="1" max="6" /></label>
        <label>
          theme
          <select v-model="theme">
            <option value="normal">normal</option>
            <option value="tag">tag</option>
          </select>
        </label>
        <label>
          shape
          <select v-model="shape">
            <option value="normal">normal</option>
            <option value="round">round</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="split" type="checkbox" /> split</label>
        <label><input v-model="autoValue" type="checkbox" /> 不设置 value（自动生成标识）</label>
        <label><input v-model="subTabBar" type="checkbox" /> 子菜单（我的）</label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="showBadge" type="checkbox" /> 显示徽标</label>
        <label><input v-model="showIcon" type="checkbox" /> 显示图标</label>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="setValue('home')">选中首页</button>
        <button type="button" @click="setValue('app')">选中应用</button>
        <button type="button" @click="setValue('user')">选中我的</button>
        <button type="button" @click="setValue(['user', 'user-child-1'])">选中子项一</button>
      </div>
    </FloatingPanel>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import { Icon as TIcon } from 'tdesign-icons-vue-next';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const allItems = [
  { key: 'home', label: '首页', value: 'home', icon: 'home', badgeProps: {} },
  { key: 'app', label: '应用', value: 'app', icon: 'app', badgeProps: { dot: true } },
  { key: 'chat', label: '消息', value: 'chat', icon: 'chat', badgeProps: { count: 5 } },
  { key: 'user', label: '我的', value: 'user', icon: 'user', badgeProps: {} },
  { key: 'setting', label: '设置', value: 'setting', icon: 'setting', badgeProps: {} },
  { key: 'more', label: '更多', value: 'more', icon: 'more', badgeProps: {} },
];

const subMenu = [
  { value: 'user-child-1', label: '子项一' },
  { value: 'user-child-2', label: '子项二' },
];

const count = ref(4);
const visibleItems = computed(() => allItems.slice(0, count.value));
const theme = ref<'normal' | 'tag'>('normal');
const shape = ref<'normal' | 'round'>('normal');
const split = ref(false);
const autoValue = ref(false);
const subTabBar = ref(false);
const showBadge = ref(true);
const showIcon = ref(true);
const value = ref<any>('home');
const tabKey = ref(0);
const { logs, log } = useTestLog();

watch(autoValue, (val) => {
  tabKey.value += 1;
  value.value = val ? 0 : 'home';
  log('autoValue ->', val);
});

watch(subTabBar, (val) => {
  if (!val && Array.isArray(value.value)) {
    value.value = value.value[0];
  }
  log('subTabBar ->', val);
});

watch(count, (val) => {
  if (typeof value.value === 'string' && !visibleItems.value.some((item) => item.value === value.value)) {
    value.value = autoValue.value ? 0 : visibleItems.value[0]?.value;
  }
  log('count ->', val);
});

const setValue = (val: any) => {
  value.value = val;
  log('setValue', val);
};

const onChange = (...args: unknown[]) => {
  log('change', ...args);
};
</script>