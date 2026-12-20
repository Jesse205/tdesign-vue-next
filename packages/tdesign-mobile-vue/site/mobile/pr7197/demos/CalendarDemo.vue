<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">
        type={{ type }} / usePopup={{ usePopup }} / switchMode={{ switchMode }} / 已选：{{ selectedText || '暂无' }}
      </div>
      <t-button v-if="usePopup" theme="primary" block @click="visible = true">打开日历弹窗</t-button>
      <t-calendar
        v-model:visible="visible"
        :use-popup="usePopup"
        :type="type"
        :switch-mode="switchMode"
        :readonly="readonly"
        :allow-same-day="allowSameDay"
        :first-day-of-week="firstDayOfWeek"
        :min-date="minDate"
        :max-date="maxDate"
        :format="format"
        :confirm-btn="confirmBtn"
        :value="value"
        title="测试日历"
        @change="onChange"
        @select="onSelect"
        @confirm="onConfirm"
        @close="onClose"
        @panel-change="onPanelChange"
        @scroll="onScroll"
      />
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="日历测试配置">
      <div class="pr7197-control-row">
        <label>
          type
          <select v-model="type">
            <option value="single">single</option>
            <option value="multiple">multiple</option>
            <option value="range">range</option>
          </select>
        </label>
        <label>
          switchMode
          <select v-model="switchMode">
            <option value="none">none</option>
            <option value="month">month</option>
            <option value="year-month">year-month</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="usePopup" type="checkbox" /> usePopup</label>
        <label><input v-model="readonly" type="checkbox" /> readonly</label>
        <label><input v-model="allowSameDay" type="checkbox" /> allowSameDay</label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="useCustomFormat" type="checkbox" /> 自定义 format（prefix/suffix）</label>
        <label><input v-model="constrainRange" type="checkbox" /> 收紧 minDate/maxDate 到 2024 年</label>
      </div>
      <div class="pr7197-control-row">
        <label>
          firstDayOfWeek
          <select v-model.number="firstDayOfWeek">
            <option :value="0">0（周日）</option>
            <option :value="1">1（周一）</option>
          </select>
        </label>
        <button type="button" @click="visible = true">打开日历弹窗</button>
        <button type="button" @click="visible = false">关闭弹窗</button>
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

const props = defineProps<{ feature: Pr7197Feature }>();

const visible = ref(false);
const usePopup = ref(true);
const type = ref<'single' | 'multiple' | 'range'>('single');
const switchMode = ref<'none' | 'month' | 'year-month'>('none');
const readonly = ref(false);
const allowSameDay = ref(false);
const firstDayOfWeek = ref(0);
const useCustomFormat = ref(false);
const constrainRange = ref(false);
const selectedText = ref('');
const value = ref<any>(new Date(2024, 5, 15));

watch(type, (nextType) => {
  if (nextType === 'single') {
    value.value = new Date(2024, 5, 15);
  } else if (nextType === 'multiple') {
    value.value = [new Date(2024, 5, 15)];
  } else {
    value.value = [new Date(2024, 5, 10), new Date(2024, 5, 20)];
  }
});

const confirmBtn = computed(() => (props.feature.id === 'calendar-2' ? '确定' : undefined));

const minDate = computed(() => (constrainRange.value ? new Date(2024, 0, 1) : new Date(2023, 0, 1)));
const maxDate = computed(() => (constrainRange.value ? new Date(2024, 11, 31) : new Date(2026, 11, 31)));

const format = computed(() =>
  useCustomFormat.value
    ? (day: any) => {
        day.prefix = '初';
        day.suffix = '¥60';
        day.className = 'calendar-demo-format';
        return day;
      }
    : undefined,
);

const { logs, log } = useTestLog();

const formatValue = (val: unknown): string => {
  if (val instanceof Date) {
    return `${val.getFullYear()}-${String(val.getMonth() + 1).padStart(2, '0')}-${String(val.getDate()).padStart(2, '0')}`;
  }
  if (Array.isArray(val)) return val.map((item) => formatValue(item)).join(' ~ ');
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    return Object.keys(obj)
      .map((key) => `${key}:${formatValue(obj[key])}`)
      .join(', ');
  }
  return String(val ?? '');
};

const onChange = (val: unknown) => {
  selectedText.value = formatValue(val);
  log('change', selectedText.value);
};

const onSelect = (val: unknown) => {
  selectedText.value = formatValue(val);
  log('select', selectedText.value);
};

const onConfirm = (val: unknown) => {
  selectedText.value = formatValue(val);
  log('confirm', selectedText.value);
  visible.value = false;
};

const onClose = (context: unknown) => {
  log('close', context);
};

const onPanelChange = (context: unknown) => {
  log('panel-change', context);
};

const onScroll = (context: unknown) => {
  const top = (context as any)?.scrollTop;
  log('scroll', { scrollTop: top });
};
</script>