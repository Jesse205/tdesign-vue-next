<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">
        current={{ current }} / currentStatus={{ currentStatus }} / layout={{ layout }} / sequence={{ sequence }} / theme={{ theme }} / readonly={{ readonly }}
      </div>
      <t-steps
        :current="current"
        :current-status="currentStatus"
        :layout="layout"
        :sequence="sequence"
        :theme="theme"
        :readonly="readonly"
        @change="onChange"
      >
        <t-step-item
          v-for="(item, index) in steps"
          :key="item.key"
          :title="item.title"
          :content="item.content"
          :title-right="customContent ? `右侧 ${index + 1}` : undefined"
          :extra="customContent ? `额外信息 ${index + 1}` : undefined"
          :icon="customContent ? customIconFn : undefined"
        />
      </t-steps>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="步骤条测试配置">
      <div class="pr7197-control-row">
        <label>current {{ current }} <input v-model.number="current" type="range" min="0" :max="Math.max(steps.length - 1, 0)" /></label>
        <label>
          currentStatus
          <select v-model="currentStatus">
            <option value="default">default</option>
            <option value="process">process</option>
            <option value="finish">finish</option>
            <option value="error">error</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label>
          layout
          <select v-model="layout">
            <option value="horizontal">horizontal</option>
            <option value="vertical">vertical</option>
          </select>
        </label>
        <label>
          sequence
          <select v-model="sequence">
            <option value="positive">positive</option>
            <option value="reverse">reverse</option>
          </select>
        </label>
        <label>
          theme
          <select v-model="theme">
            <option value="default">default</option>
            <option value="dot">dot</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="readonly" type="checkbox" /> readonly</label>
        <label><input v-model="customContent" type="checkbox" /> 自定义内容（标题/右侧/描述/图标/额外内容）</label>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="addStep">新增步骤</button>
        <button type="button" @click="removeStep">删除末尾步骤</button>
      </div>
    </FloatingPanel>
  </div>
</template>

<script lang="ts" setup>
import { h, ref, watch } from 'vue';
import { CheckCircleIcon } from 'tdesign-icons-vue-next';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const current = ref(1);
const currentStatus = ref<'default' | 'process' | 'finish' | 'error'>('process');
const layout = ref<'horizontal' | 'vertical'>('horizontal');
const sequence = ref<'positive' | 'reverse'>('positive');
const theme = ref<'default' | 'dot'>('default');
const readonly = ref(false);
const customContent = ref(false);
const steps = ref([
  { key: '1', title: '步骤一', content: '描述一' },
  { key: '2', title: '步骤二', content: '描述二' },
  { key: '3', title: '步骤三', content: '描述三' },
  { key: '4', title: '步骤四', content: '描述四' },
]);
const { logs, log } = useTestLog();

const customIconFn = () => h(CheckCircleIcon, { size: '20px' });

const onChange = (val: string | number) => {
  current.value = Number(val);
  log('change', { current: current.value });
};

const addStep = () => {
  const next = steps.value.length + 1;
  steps.value.push({ key: `${Date.now()}-${next}`, title: `步骤${next}`, content: `描述${next}` });
  log('addStep ->', steps.value.length);
};

const removeStep = () => {
  if (steps.value.length <= 1) return;
  steps.value.pop();
  if (current.value > steps.value.length - 1) current.value = steps.value.length - 1;
  log('removeStep ->', steps.value.length);
};

watch(steps, (val) => {
  if (current.value > val.length - 1) current.value = Math.max(val.length - 1, 0);
}, { deep: true });
</script>