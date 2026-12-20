<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">
        当前选中值：{{ JSON.stringify(value) }}（{{ useOptions ? 'options 模式' : '子组件模式' }}）
      </div>
      <t-checkbox-group
        v-if="useOptions"
        v-model="value"
        :disabled="disabled"
        :readonly="readonly"
        :borderless="borderless"
        :direction="direction"
        :max="max > 0 ? max : undefined"
        :options="options"
        @change="onChange"
      />
      <t-checkbox-group
        v-else
        v-model="value"
        :disabled="disabled"
        :readonly="readonly"
        :borderless="borderless"
        :direction="direction"
        :max="max > 0 ? max : undefined"
        @change="onChange"
      >
        <t-checkbox
          v-for="item in options"
          :key="String(item.value ?? 'all')"
          :value="item.value"
          :label="item.label"
          :check-all="item.checkAll"
          :content="item.content"
          :icon="item.icon ?? icon"
          :disabled="item.disabled"
        />
      </t-checkbox-group>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="复选框测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="useOptions" type="checkbox" /> 使用 options 模式</label>
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="readonly" type="checkbox" /> readonly</label>
        <label><input v-model="borderless" type="checkbox" /> borderless</label>
      </div>
      <div class="pr7197-control-row">
        <label>
          direction
          <select v-model="direction">
            <option value="vertical">vertical</option>
            <option value="horizontal">horizontal</option>
          </select>
        </label>
        <label>
          icon
          <select v-model="icon">
            <option value="circle">circle</option>
            <option value="rectangle">rectangle</option>
            <option value="line">line</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label>max（0 为不限）{{ max }} <input v-model.number="max" type="range" min="0" max="4" /></label>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="addOption">新增选项</button>
        <button type="button" @click="removeOption">删除末尾选项</button>
        <button type="button" @click="toggleAll">切换全选项禁用</button>
        <button type="button" @click="value = []">清空选中</button>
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

const value = ref<Array<string | number | boolean>>([1]);
const disabled = ref(false);
const readonly = ref(false);
const borderless = ref(false);
const direction = ref<'vertical' | 'horizontal'>('vertical');
const max = ref(0);
const useOptions = ref(true);
const icon = ref<'circle' | 'rectangle' | 'line'>('circle');
const options = ref<any[]>([
  { label: '全选', checkAll: true },
  { label: '选项一', value: 1, content: '描述信息' },
  { label: '选项二', value: 2 },
  { label: '选项三', value: 3 },
]);
const { logs, log } = useTestLog();

const onChange = (val: unknown, context: unknown) => {
  log('change', val, { type: (context as any)?.type });
};

const addOption = () => {
  const next = Math.max(...options.value.filter((item) => item.value != null).map((item) => Number(item.value)), 0) + 1;
  options.value = [...options.value, { label: `选项${next}`, value: next }];
};

const removeOption = () => {
  if (options.value.length > 2) {
    options.value = options.value.slice(0, -1);
    value.value = value.value.filter((item) => options.value.some((option) => option.value === item));
  }
};

const toggleAll = () => {
  const target = options.value.find((item) => item.checkAll);
  if (target) target.disabled = !target.disabled;
};
</script>