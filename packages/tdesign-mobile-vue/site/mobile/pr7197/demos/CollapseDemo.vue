<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">当前展开值：{{ JSON.stringify(activeValue) }}</div>
      <t-collapse
        :key="renderKey"
        v-bind="collapseBindProps"
        :expand-mutex="expandMutex"
        :default-expand-all="defaultExpandAll"
        :disabled="disabled"
        :expand-icon="customIcon ? customExpandIcon : undefined"
        :theme="theme"
        @change="onChange"
      >
        <t-collapse-panel
          v-for="panel in panels"
          :key="String(panel.value)"
          :value="panel.value"
          :header="panel.header"
          :placement="placement"
          :destroy-on-collapse="destroyOnCollapse"
        >
          {{ panel.content }}
        </t-collapse-panel>
      </t-collapse>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="折叠面板测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="expandMutex" type="checkbox" /> expandMutex（手风琴）</label>
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="customIcon" type="checkbox" /> 自定义展开图标</label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="destroyOnCollapse" type="checkbox" /> destroyOnCollapse</label>
        <label>
          theme
          <select v-model="theme">
            <option value="default">default</option>
            <option value="card">card</option>
          </select>
        </label>
        <label>
          placement
          <select v-model="placement">
            <option value="top">top</option>
            <option value="bottom">bottom</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="toggleDefaultExpandAll">
          切换 defaultExpandAll（当前 {{ defaultExpandAll }}，会重新挂载）
        </button>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="activeValue = panels.map((item) => item.value)">全部展开</button>
        <button type="button" @click="activeValue = []">全部收起</button>
        <button type="button" @click="addPanel">新增面板</button>
        <button type="button" @click="removePanel">删除末尾面板</button>
      </div>
    </FloatingPanel>
  </div>
</template>

<script lang="ts" setup>
import { computed, h, ref } from 'vue';
import { ChevronDownIcon } from 'tdesign-icons-vue-next';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const activeValue = ref<Array<string | number>>(['1']);
const panels = ref([
  { value: '1', header: '面板一', content: '面板一内容' },
  { value: '2', header: '面板二', content: '面板二内容' },
  { value: '3', header: '面板三', content: '面板三内容' },
]);
const expandMutex = ref(false);
const defaultExpandAll = ref(false);
const disabled = ref(false);
const customIcon = ref(false);
const destroyOnCollapse = ref(false);
const theme = ref<'default' | 'card'>('default');
const placement = ref<'top' | 'bottom'>('top');
const renderKey = ref(0);
const uncontrolled = ref(false);
const { logs, log } = useTestLog();

const collapseBindProps = computed(() => (uncontrolled.value ? {} : { value: activeValue.value }));

const customExpandIcon = () => h(ChevronDownIcon);

const onChange = (val: Array<string | number>) => {
  activeValue.value = val;
  log('change', val);
};

const toggleDefaultExpandAll = () => {
  defaultExpandAll.value = !defaultExpandAll.value;
  uncontrolled.value = true;
  activeValue.value = [];
  renderKey.value += 1;
  log('defaultExpandAll ->', defaultExpandAll.value);
};

const addPanel = () => {
  const value = String(panels.value.length + 1);
  panels.value.push({ value, header: `面板${panels.value.length + 1}`, content: `面板${panels.value.length + 1}内容` });
};

const removePanel = () => {
  if (panels.value.length <= 1) return;
  const removed = panels.value.pop();
  activeValue.value = activeValue.value.filter((item) => item !== removed?.value);
};
</script>