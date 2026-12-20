<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">当前值：单选 {{ JSON.stringify(value1) }} / 自定义内容 {{ JSON.stringify(value2) }}</div>
      <t-dropdown-menu
        :direction="direction"
        :show-overlay="showOverlay"
        :close-on-click-overlay="closeOnClickOverlay"
        @menu-opened="log('menu-opened')"
        @menu-closed="log('menu-closed')"
      >
        <t-dropdown-item
          label="选项菜单"
          :disabled="disabled"
          :options="options"
          :multiple="multiple"
          :options-columns="optionsColumns"
          options-layout="columns"
          :keep-label-active="multiple"
          :model-value="value1"
          @update:model-value="onValue1Update"
          @change="(val) => log('item change', val)"
          @confirm="(val) => log('item confirm', val)"
          @reset="(val) => log('item reset', val)"
          @open="log('item open')"
          @opened="log('item opened')"
          @close="log('item close')"
          @closed="log('item closed')"
        />
        <t-dropdown-item v-model="value2" label="自定义内容" :options="options.slice(0, 2)">
          <div class="dropdown-custom-content">
            <div>这是默认插槽自定义内容，可通过悬浮面板修改菜单配置。</div>
            <t-button size="small" theme="primary" variant="outline" @click="log('custom content button click')">
              自定义按钮
            </t-button>
          </div>
          <template #footer>
            <div class="dropdown-custom-footer">自定义 footer 插槽</div>
          </template>
        </t-dropdown-item>
      </t-dropdown-menu>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="下拉菜单测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="multiple" type="checkbox" /> multiple</label>
        <label><input v-model="showOverlay" type="checkbox" /> showOverlay</label>
        <label><input v-model="closeOnClickOverlay" type="checkbox" /> closeOnClickOverlay</label>
      </div>
      <div class="pr7197-control-row">
        <label>
          direction
          <select v-model="direction">
            <option value="down">down</option>
            <option value="up">up</option>
          </select>
        </label>
        <label>optionsColumns {{ optionsColumns }} <input v-model.number="optionsColumns" type="range" min="1" max="3" /></label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="disableSecondOption" type="checkbox" /> 禁用第二个选项</label>
        <label><input v-model="disabled" type="checkbox" /> 禁用选项菜单</label>
        <button type="button" @click="addOption">新增选项</button>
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

const multiple = ref(false);
const value1 = ref<any>('1');
const value2 = ref<string | number>('1');
const direction = ref<'down' | 'up'>('down');
const showOverlay = ref(true);
const closeOnClickOverlay = ref(true);
const optionsColumns = ref(1);
const disableSecondOption = ref(false);
const disabled = ref(false);
const { logs, log } = useTestLog();

watch(multiple, (val) => {
  value1.value = val ? ['1'] : '1';
  log('multiple ->', val);
});

watch(direction, (val) => {
  log('direction ->', val);
});

const baseOptions = ref([
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三', value: '3' },
  { label: '选项四', value: '4' },
  { label: '选项五', value: '5' },
]);

const options = computed(() =>
  baseOptions.value.map((item, index) => ({
    ...item,
    disabled: disableSecondOption.value && index === 1,
  })),
);

const addOption = () => {
  const next = baseOptions.value.length + 1;
  baseOptions.value.push({ label: `选项${next}`, value: String(next) });
};

const onValue1Update = (val: unknown) => {
  value1.value = val;
  log('update:modelValue', val);
};
</script>

<style lang="less" scoped>
.dropdown-custom-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  font-size: 13px;
  line-height: 20px;
}

.dropdown-custom-footer {
  padding: 8px 12px;
  border-top: 1px solid #eee;
  font-size: 12px;
  color: #666;
}
</style>