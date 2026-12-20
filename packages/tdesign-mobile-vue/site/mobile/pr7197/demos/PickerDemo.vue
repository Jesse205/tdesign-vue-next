<template>
  <div>
    <div class="pr7197-demo-block">
      <t-cell title="选择地区" :note="values.join(' / ')" arrow @click="visible = true" />
      <div class="picker-demo-tip">
        当前字段别名模式：{{ keysMode === 'custom' ? '自定义 value=code / label=name / disabled=off' : '默认 value / label / disabled' }}
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="选择器测试配置（弹窗打开时也可调整）">
      <div class="pr7197-control-row">
        <label>
          keys 别名模式
          <select v-model="keysMode">
            <option value="default">默认（label/value/disabled）</option>
            <option value="custom">自定义（name/code/off）</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="visible = true">打开选择器弹窗</button>
        <button type="button" @click="visible = false">关闭弹窗</button>
      </div>
      <div class="pr7197-control-row">
        <label>
          当前值
          <input :value="values.join(',')" type="text" readonly />
        </label>
      </div>
    </FloatingPanel>

    <t-popup v-model="visible" placement="bottom">
      <t-picker
        v-model="values"
        title="选择地区"
        :columns="columns"
        :keys="keys"
        @confirm="onConfirm"
        @cancel="onCancel"
        @pick="onPick"
      />
    </t-popup>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const visible = ref(false);
const keysMode = ref<'default' | 'custom'>('default');
const values = ref<Array<string | number>>(['北京']);

const defaultColumns = [
  [
    { label: '北京', value: '北京' },
    { label: '上海', value: '上海', disabled: true },
    { label: '广州', value: '广州' },
    { label: '深圳', value: '深圳' },
  ],
];

const customColumns = [
  [
    { name: '北京', code: 'BJ' },
    { name: '上海', code: 'SH', off: true },
    { name: '广州', code: 'GZ' },
    { name: '深圳', code: 'SZ' },
  ],
];

const keys = computed(() =>
  keysMode.value === 'custom'
    ? {
        value: 'code',
        label: 'name',
        disabled: 'off',
      }
    : undefined,
);

const columns = computed(() => (keysMode.value === 'custom' ? customColumns : defaultColumns));

watch(keysMode, (mode) => {
  values.value = mode === 'custom' ? ['BJ'] : ['北京'];
  log('keysMode ->', mode);
});

const { logs, log } = useTestLog();

const onConfirm = (val: unknown) => {
  log('confirm', val);
  visible.value = false;
};

const onCancel = () => {
  log('cancel');
  visible.value = false;
};

const onPick = (val: unknown) => {
  log('pick', val);
};
</script>

<style lang="less" scoped>
.picker-demo-tip {
  margin-top: 10px;
  font-size: 12px;
  color: #666;
}
</style>