<template>
  <div class="pr7197-page">
    <template v-if="feature">
      <t-cell-group class="pr7197-meta">
        <t-cell :title="`${feature.component} · ${feature.id}`" :note="`${currentIndex + 1} / ${features.length}`" />
      </t-cell-group>

      <div class="pr7197-section">
        <div class="pr7197-label">测试功能</div>
        <div class="pr7197-text">{{ feature.feature }}</div>
      </div>

      <div class="pr7197-section">
        <div class="pr7197-label">测试方法</div>
        <div class="pr7197-text">{{ feature.method }}</div>
      </div>

      <div class="pr7197-demo">
        <router-view :key="`${feature.id}-${pageKey}`" />
      </div>

      <div class="pr7197-reset">
        <t-button size="small" theme="default" variant="outline" @click="pageKey += 1">重置当前页状态</t-button>
      </div>

      <div class="pr7197-nav">
        <t-button theme="default" size="medium" :disabled="!prevFeature" @click="go(prevFeature)">上一个</t-button>
        <t-button theme="primary" variant="text" size="medium" @click="router.push({ name: 'pr7197-overview' })">
          返回概览
        </t-button>
        <t-button theme="primary" size="medium" :disabled="!nextFeature" @click="go(nextFeature)">下一个</t-button>
      </div>
    </template>

    <div v-else class="pr7197-missing">
      <p>未找到功能 ID：{{ route.meta.featureId ?? route.params.featureId }}</p>
      <t-button theme="primary" @click="router.push({ name: 'pr7197-overview' })">返回测试概览</t-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { features, featureMap, type Pr7197Feature } from './features';
import './styles.less';

const route = useRoute();
const router = useRouter();
const pageKey = ref(0);

const feature = computed<Pr7197Feature | undefined>(() => {
  const featureId = String(route.meta.featureId ?? route.params.featureId ?? '');
  return featureMap.get(featureId);
});
const currentIndex = computed(() => features.findIndex((item) => item.id === feature.value?.id));
const prevFeature = computed(() => (currentIndex.value > 0 ? features[currentIndex.value - 1] : undefined));
const nextFeature = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < features.length - 1 ? features[currentIndex.value + 1] : undefined,
);

const go = (target?: Pr7197Feature) => {
  if (!target) return;
  router.push({ name: `pr7197-${target.id}` });
};

watch(
  () => route.meta.featureId ?? route.params.featureId,
  () => {
    window.scrollTo(0, 0);
  },
);
</script>