<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">当前选中值：{{ JSON.stringify(value) }}</div>
      <t-radio-group
        v-if="useOptions"
        v-model="value"
        :disabled="disabled"
        :readonly="readonly"
        :borderless="borderless"
        :direction="direction"
        :placement="placement"
        :allow-uncheck="allowUncheck"
        :icon="icon"
        :name="groupName"
        :options="options"
        @change="onChange"
      />
      <t-radio-group
        v-else
        v-model="value"
        :disabled="disabled"
        :readonly="readonly"
        :borderless="borderless"
        :direction="direction"
        :placement="placement"
        :allow-uncheck="allowUncheck"
        :icon="icon"
        :name="groupName"
        @change="onChange"
      >
        <t-radio
          v-for="item in options"
          :key="String(item.value)"
          :value="item.value"
          :label="item.label"
          :disabled="item.disabled"
        />
      </t-radio-group>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="单选框测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="useOptions" type="checkbox" /> options 模式</label>
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="readonly" type="checkbox" /> readonly</label>
        <label><input v-model="borderless" type="checkbox" /> borderless</label>
        <label><input v-model="allowUncheck" type="checkbox" /> allowUncheck</label>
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
          placement
          <select v-model="placement">
            <option value="left">left</option>
            <option value="right">right</option>
          </select>
        </label>
        <label>
          icon
          <select v-model="icon">
            <option value="circle">circle</option>
            <option value="line">line</option>
            <option value="dot">dot</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label>
          name
          <input v-model="groupName" type="text" />
        </label>
        <button type="button" @click="value = '2'">选中选项二</button>
        <button type="button" @click="value = ''">清空选中</button>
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

const value = ref<string | number>('1');
const useOptions = ref(true);
const disabled = ref(false);
const readonly = ref(false);
const borderless = ref(false);
const direction = ref<'vertical' | 'horizontal'>('vertical');
const placement = ref<'left' | 'right'>('left');
const allowUncheck = ref(false);
const icon = ref<'circle' | 'line' | 'dot'>('circle');
const groupName = ref('radio-demo');
const options = ref([
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三（禁用）', value: '3', disabled: true },
]);
const { logs, log } = useTestLog();

const onChange = (val: unknown, context: unknown) => {
  log('change', val, { name: (context as any)?.name });
};
</script>