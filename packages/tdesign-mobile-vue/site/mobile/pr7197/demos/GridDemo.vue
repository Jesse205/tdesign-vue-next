<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">
        column={{ column }} / gutter={{ gutter }} / border={{ border }} / align={{ align }} / hover={{ hover }}
      </div>
      <div class="grid-demo-wrapper">
        <t-grid :column="column" :gutter="gutter" :border="border" :align="align" :hover="hover">
          <t-grid-item
            v-for="item in count"
            :key="item"
            :text="`入口${item}`"
            :image="imageUrl"
            @click="onItemClick(item)"
          />
        </t-grid>
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="宫格测试配置">
      <div class="pr7197-control-row">
        <label>column {{ column }} <input v-model.number="column" type="range" min="0" max="6" /></label>
        <label>gutter {{ gutter }} <input v-model.number="gutter" type="range" min="0" max="24" step="2" /></label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="border" type="checkbox" /> border</label>
        <label><input v-model="hover" type="checkbox" /> hover</label>
        <label>
          align
          <select v-model="align">
            <option value="left">left</option>
            <option value="center">center</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label>数量 {{ count }} <input v-model.number="count" type="range" min="1" max="12" /></label>
        <button type="button" @click="column = 0">column=0 自动尺寸</button>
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

const imageUrl = 'https://tdesign.gtimg.com/mobile/demos/example1.png';
const column = ref(4);
const gutter = ref(8);
const border = ref(false);
const align = ref<'left' | 'center'>('center');
const hover = ref(false);
const count = ref(8);
const { logs, log } = useTestLog();

const onItemClick = (index: number) => {
  log('grid-item click', index);
};
</script>

<style lang="less" scoped>
.grid-demo-wrapper {
  overflow-x: auto;
  padding-bottom: 4px;
}
</style>