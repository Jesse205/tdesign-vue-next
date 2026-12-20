<template>
  <div class="tdesign-mobile-home">
    <div class="tdesign-mobile-logo">
      <img src="https://tdesign.gtimg.com/site/TDesign.png" alt="logo" />
      <p>TDesign 适配 Vue 的移动端组件库</p>
    </div>
    <t-cell-group class="pr7197-entry">
      <t-cell
        title="PR #7197 测试入口"
        description="移动端 inject/provide 注入 Key 重构测试"
        arrow
        @click="goPr7197"
      />
    </t-cell-group>
    <t-collapse
      v-for="(doc, index) in docs.filter((x) => x.type === 'component')"
      :key="doc.title"
      :expand-icon="false"
    >
      <t-collapse-panel
        :value="index"
        :header="doc.title"
        :expand-icon="() => h(iconDefault[doc.titleEn], { size: '24px' })"
      >
        <t-cell-group class="collapse__content">
          <t-cell
            v-for="comItem in doc.children.filter((x) => x.name !== 'icon')"
            :key="comItem.name"
            style="height: 56px"
            :title="comItem.title"
            arrow
            @click="onClick(comItem)"
          ></t-cell>
        </t-cell-group>
      </t-collapse-panel>
    </t-collapse>
  </div>
</template>
<script lang="ts" setup>
import { h } from 'vue';
import { AppIcon, BulletpointIcon, ViewModuleIcon, ImageIcon, InternetIcon, ChatIcon } from 'tdesign-icons-vue-next';
import { docs } from '../../docs.config';
import router from '../router';

const iconDefault = {
  'Global Config': InternetIcon,
  Base: AppIcon,
  Navigation: ViewModuleIcon,
  Form: BulletpointIcon,
  'Data Display': ImageIcon,
  FeedBack: ChatIcon,
};

const onClick = (comItem: any) => {
  router.push({ path: comItem.name });
};

const goPr7197 = () => {
  router.push('/pr7197/overview');
};
</script>

<style lang="less" scoped>
.tdesign-mobile-home {
  .pr7197-entry {
    margin: 0 0 8px;
  }

  .collapse__content {
    --td-cell-horizontal-padding: 0;
    --td-cell-right-icon-font-size: 16px;
  }
}
</style>
