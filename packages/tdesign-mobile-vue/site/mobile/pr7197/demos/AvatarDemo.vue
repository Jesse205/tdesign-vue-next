<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">头像组（shape={{ groupShape }}，size={{ groupSize }}，max={{ max }}，数量 {{ count }}）</div>
      <t-avatar-group
        :key="groupKey"
        :shape="groupShape"
        :size="groupSize"
        :max="max"
        :cascading="cascading"
        @collapsed-item-click="onCollapsedClick"
      >
        <t-avatar
          v-for="item in count"
          :key="item"
          :image="avatarImage"
          :shape="mixConfig && item % 2 === 0 ? 'round' : undefined"
          :size="mixConfig && item % 2 === 0 ? 'small' : undefined"
        />
      </t-avatar-group>
    </div>
    <div v-if="borderCompare" class="pr7197-demo-block">
      <div class="pr7197-block-title">独立头像对比（不继承头像组配置）</div>
      <t-avatar :image="avatarImage" shape="circle" size="medium" />
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="头像测试配置">
      <div class="pr7197-control-row">
        <label>
          分组 shape
          <select v-model="groupShape">
            <option value="circle">circle</option>
            <option value="round">round</option>
          </select>
        </label>
        <label>
          分组 size
          <select v-model="groupSize">
            <option value="small">small</option>
            <option value="medium">medium</option>
            <option value="large">large</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label>max {{ max }} <input v-model.number="max" type="range" min="1" max="6" /></label>
        <label>数量 {{ count }} <input v-model.number="count" type="range" min="1" max="8" /></label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="mixConfig" type="checkbox" /> 子头像混合独立 shape/size</label>
        <label><input v-model="borderCompare" type="checkbox" /> 显示独立头像对比</label>
      </div>
      <div class="pr7197-control-row">
        <label>
          cascading
          <select v-model="cascading">
            <option value="right-up">right-up</option>
            <option value="left-up">left-up</option>
          </select>
        </label>
        <button type="button" @click="groupKey += 1">重新挂载头像组</button>
      </div>
      <div class="pr7197-block-title" style="margin-bottom: 0">
        注：avatar-group 以快照方式 provide 配置（既有响应式问题），修改分组 shape/size 后需点击重新挂载才会透传到子头像。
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

const avatarImage = 'https://tdesign.gtimg.com/mobile/demos/avatar1.png';
const groupShape = ref<'circle' | 'round'>('circle');
const groupSize = ref('medium');
const max = ref(3);
const count = ref(5);
const mixConfig = ref(false);
const borderCompare = ref(true);
const cascading = ref('right-up');
const groupKey = ref(0);
const { logs, log } = useTestLog();

const onCollapsedClick = (context: { e: MouseEvent }) => {
  log('collapsed-item-click', { type: context?.e?.type });
};
</script>