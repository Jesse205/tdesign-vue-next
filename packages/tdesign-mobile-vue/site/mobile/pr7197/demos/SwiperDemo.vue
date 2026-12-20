<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">
        current={{ current }} / autoplay={{ autoplay }} / loop={{ loop }} / direction={{ vertical ? 'vertical' : 'horizontal' }} / height={{ fixedHeight ? '180px' : '自适应' }}
      </div>
      <t-swiper
        :key="swiperKey"
        v-model:current="current"
        :autoplay="autoplay"
        :loop="loop"
        :direction="vertical ? 'vertical' : 'horizontal'"
        :navigation="navigation"
        :height="height"
        :duration="duration"
        @change="onChange"
        @click="onClick"
      >
        <t-swiper-item v-for="(item, index) in slides" :key="item.key">
          <div class="swiper-demo-slide" :style="{ background: item.color }">
            <div class="swiper-demo-slide__title">{{ item.text }}</div>
            <div class="swiper-demo-slide__desc">索引 {{ index }}</div>
          </div>
        </t-swiper-item>
      </t-swiper>
      <div v-if="loop" class="swiper-demo-note">
        提示：loop 在子项注册时读取快照，动态切换 loop 后点击「重新挂载 Swiper」才会生效（既有响应式问题）。
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="轮播测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="autoplay" type="checkbox" /> autoplay</label>
        <label><input v-model="loop" type="checkbox" /> loop</label>
        <label><input v-model="vertical" type="checkbox" /> 纵向</label>
        <label><input v-model="fixedHeight" type="checkbox" /> 固定高度 180px</label>
      </div>
      <div class="pr7197-control-row">
        <label>
          navigation.type
          <select v-model="navType">
            <option value="dots">dots</option>
            <option value="dots-bar">dots-bar</option>
            <option value="fraction">fraction</option>
          </select>
        </label>
        <label>
          navigation.placement
          <select v-model="navPlacement">
            <option value="inside">inside</option>
            <option value="outside">outside</option>
          </select>
        </label>
        <label><input v-model="showControls" type="checkbox" /> showControls</label>
      </div>
      <div class="pr7197-control-row">
        <label>current {{ current }} <input v-model.number="current" type="range" min="0" :max="Math.max(slides.length - 1, 0)" /></label>
        <label>duration {{ duration }} <input v-model.number="duration" type="range" min="100" max="1000" step="100" /></label>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="addSlide">新增轮播项</button>
        <button type="button" @click="removeSlide">删除末尾轮播项</button>
        <button type="button" @click="remount">重新挂载 Swiper</button>
      </div>
    </FloatingPanel>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const colors = ['#e8f1ff', '#e8f8ee', '#fff4e5', '#f3e8ff', '#ffe8ee', '#e6f7ff'];
const slides = ref(
  [1, 2, 3, 4].map((n) => ({
    key: `slide-${n}`,
    text: `轮播项 ${n}`,
    color: colors[(n - 1) % colors.length],
  })),
);
const current = ref(0);
const autoplay = ref(false);
const loop = ref(false);
const vertical = ref(false);
const fixedHeight = ref(true);
const navType = ref<'dots' | 'dots-bar' | 'fraction'>('dots');
const navPlacement = ref<'inside' | 'outside'>('inside');
const showControls = ref(true);
const duration = ref(500);
const swiperKey = ref(0);
const { logs, log } = useTestLog();

const navigation = computed(() => ({
  type: navType.value,
  paginationPosition: 'bottom',
  placement: navPlacement.value,
  showControls: showControls.value,
}));

const height = computed(() => (fixedHeight.value ? '180px' : undefined));

const onChange = (index: number, context: unknown) => {
  current.value = index;
  log('change', index, { source: (context as any)?.source });
};

const onClick = (index: number) => {
  log('click', index);
};

const addSlide = () => {
  const next = slides.value.length + 1;
  slides.value.push({
    key: `slide-${Date.now()}-${next}`,
    text: `轮播项 ${next}`,
    color: colors[(next - 1) % colors.length],
  });
  log('addSlide ->', slides.value.length);
};

const removeSlide = () => {
  if (slides.value.length <= 1) return;
  slides.value.pop();
  if (current.value > slides.value.length - 1) current.value = slides.value.length - 1;
  log('removeSlide ->', slides.value.length);
};

const remount = () => {
  swiperKey.value += 1;
  current.value = 0;
  log('remount swiper');
};
</script>

<style lang="less" scoped>
:deep(.t-swiper-item) {
  align-self: flex-start;
  height: auto !important;
}

.swiper-demo-slide {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 140px;
  border-radius: 8px;
  color: #333;

  &__title {
    font-size: 18px;
    font-weight: 600;
  }

  &__desc {
    margin-top: 4px;
    font-size: 12px;
    color: #666;
  }
}

.swiper-demo-note {
  margin-top: 8px;
  font-size: 12px;
  color: #b26a00;
  line-height: 18px;
}
</style>