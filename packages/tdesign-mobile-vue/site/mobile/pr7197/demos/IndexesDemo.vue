<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">
        当前索引：{{ current }} / showFullIndex={{ showFullIndex }} / sticky={{ sticky }} / stickyOffset={{ stickyOffset }}
      </div>
      <div class="indexes-demo-wrap">
        <t-indexes
          v-model:current="current"
          :index-list="indexList"
          :show-full-index="showFullIndex"
          :sticky="sticky"
          :sticky-offset="stickyOffset"
          @change="onChange"
          @select="onSelect"
        >
          <template v-for="group in groups" :key="group.index">
            <t-indexes-anchor :index="group.index" />
            <t-cell-group>
              <t-cell v-for="city in group.children" :key="city" :title="city" />
            </t-cell-group>
          </template>
        </t-indexes>
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="索引列表测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="sticky" type="checkbox" /> sticky</label>
        <label><input v-model="showFullIndex" type="checkbox" /> showFullIndex</label>
      </div>
      <div class="pr7197-control-row">
        <label>stickyOffset {{ stickyOffset }} <input v-model.number="stickyOffset" type="range" min="0" max="40" /></label>
        <label>
          indexList
          <select v-model="indexListMode">
            <option value="default">默认（A-Z 字母）</option>
            <option value="custom">自定义（当前分组）</option>
            <option value="long">自定义多字符（验证完整索引）</option>
            <option value="empty">空数组</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label>分组数量 {{ groupCount }} <input v-model.number="groupCount" type="range" min="1" max="8" /></label>
        <button type="button" @click="groupCount = Math.min(8, groupCount + 1)">新增锚点分组</button>
        <button type="button" @click="groupCount = Math.max(1, groupCount - 1)">删除末尾分组</button>
      </div>
    </FloatingPanel>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const allLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const allGroups = allLetters.map((letter, groupIndex) => ({
  index: letter,
  children: Array.from({ length: 6 }, (_, i) => `${letter} 组城市 ${groupIndex + 1}-${i + 1}`),
}));

const groupCount = ref(5);
const groups = computed(() => allGroups.slice(0, groupCount.value));
const indexListMode = ref<'default' | 'custom' | 'long' | 'empty'>('default');
const indexList = computed(() => {
  if (indexListMode.value === 'custom') return groups.value.map((item) => item.index);
  if (indexListMode.value === 'long') return groups.value.map((item) => `${item.index}组`);
  if (indexListMode.value === 'empty') return [];
  return undefined;
});
const sticky = ref(true);
const showFullIndex = ref(false);
const stickyOffset = ref(0);
const current = ref('A');
const { logs, log } = useTestLog();

watch(groupCount, (count) => {
  if (!groups.value.some((item) => item.index === current.value)) {
    current.value = groups.value[0]?.index ?? 'A';
  }
  log('groupCount ->', count);
});

watch(indexListMode, (mode) => {
  log('indexListMode ->', mode);
});

const onChange = (index: string) => {
  log('change', index);
};

const onSelect = (index: string) => {
  log('select', index);
};
</script>

<style lang="less" scoped>
.indexes-demo-wrap {
  height: 420px;
  overflow: hidden;
  border-radius: 8px;
}
</style>