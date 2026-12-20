<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">
        当前选中：{{ value }} / swipeable={{ swipeable }} / lazy={{ lazy }} / destroyOnHide={{ destroyOnHide }}
      </div>
      <t-tabs :key="renderKey" :value="value" :swipeable="swipeable" @change="onChange">
        <t-tab-panel
          v-for="item in panels"
          :key="item.value"
          :value="item.value"
          :label="item.label"
          :disabled="item.disabled"
          :lazy="lazy"
          :destroy-on-hide="destroyOnHide"
        >
          <PanelContent
            :name="item.content"
            @mounted="log('panel mounted', $event)"
            @unmounted="log('panel unmounted', $event)"
          />
        </t-tab-panel>
      </t-tabs>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="标签页测试配置">
      <div class="pr7197-control-row">
        <label>
          选中值
          <select v-model="value">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3（禁用项）</option>
          </select>
        </label>
        <button type="button" @click="value = '1'">选中 1</button>
        <button type="button" @click="value = '2'">选中 2</button>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="swipeable" type="checkbox" /> swipeable</label>
        <label><input v-model="lazy" type="checkbox" /> lazy（切换后重挂载）</label>
        <label><input v-model="destroyOnHide" type="checkbox" /> destroyOnHide</label>
        <label><input v-model="disableThird" type="checkbox" /> 禁用第 3 项</label>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="renderKey += 1">重新挂载标签页</button>
        <button type="button" @click="value = '2'">切到第 2 项</button>
        <button type="button" @click="value = '1'">切回第 1 项</button>
      </div>
    </FloatingPanel>
  </div>
</template>

<script lang="ts" setup>
import { computed, defineComponent, h, onMounted, onUnmounted, ref, watch } from 'vue';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const PanelContent = defineComponent({
  props: {
    name: { type: String, default: '' },
  },
  emits: ['mounted', 'unmounted'],
  setup(props, { emit }) {
    onMounted(() => emit('mounted', props.name));
    onUnmounted(() => emit('unmounted', props.name));
    return () =>
      h(
        'div',
        {
          style: {
            padding: '20px 12px',
            minHeight: '120px',
            background: '#f7f9ff',
            borderRadius: '8px',
            fontSize: '14px',
          },
        },
        `内容：${props.name}`,
      );
  },
});

const value = ref('1');
const swipeable = ref(false);
const lazy = ref(false);
const destroyOnHide = ref(false);
const disableThird = ref(false);
const renderKey = ref(0);
const { logs, log } = useTestLog();

const panels = computed(() => [
  { value: '1', label: '选项一', content: '选项一内容', disabled: false },
  { value: '2', label: '选项二', content: '选项二内容', disabled: false },
  { value: '3', label: '禁用项', content: '选项三内容', disabled: disableThird.value },
]);

watch(lazy, () => {
  renderKey.value += 1;
  log('lazy changed -> remount');
});

const onChange = (val: string | number) => {
  value.value = String(val);
  log('change', { value: val, label: panels.value.find((item) => item.value === String(val))?.label });
};
</script>