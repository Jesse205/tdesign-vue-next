<template>
  <div>
    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">组件：{{ feature.component }}（表单 disabled={{ formDisabled }} / readonly={{ formReadonly }}）</div>
      <t-form :disabled="formDisabled" :readonly="formReadonly">
        <t-form-item :label="labelText">
          <template v-if="feature.component === 'button'">
            <t-button theme="primary" type="button" @click="log('button click')">按钮</t-button>
          </template>
          <template v-else-if="feature.component === 'cell'">
            <t-cell title="单元格" description="点击测试禁用/只读透传" arrow @click="log('cell click')" />
          </template>
          <template v-else-if="feature.component === 'link'">
            <t-link theme="primary" href="javascript:;" @click="log('link click')">链接</t-link>
          </template>
          <template v-else-if="feature.component === 'rate'">
            <t-rate v-model="rateValue" @change="log('rate change', $event)" />
          </template>
          <template v-else-if="feature.component === 'search'">
            <t-search v-model="searchValue" placeholder="搜索" @change="log('search change', $event)" />
          </template>
          <template v-else-if="feature.component === 'slider'">
            <t-slider v-model="sliderValue" style="width: 100%" @change="log('slider change', $event)" />
          </template>
          <template v-else-if="feature.component === 'stepper'">
            <t-stepper v-model="stepperValue" @change="log('stepper change', $event)" />
          </template>
          <template v-else-if="feature.component === 'switch'">
            <t-switch v-model="switchValue" @change="log('switch change', $event)" />
          </template>
        </t-form-item>
      </t-form>
      <div class="hook-demo-values">
        <template v-if="feature.component === 'rate'">当前值：{{ rateValue }}</template>
        <template v-else-if="feature.component === 'search'">当前值：{{ searchValue }}</template>
        <template v-else-if="feature.component === 'slider'">当前值：{{ JSON.stringify(sliderValue) }}</template>
        <template v-else-if="feature.component === 'stepper'">当前值：{{ stepperValue }}</template>
        <template v-else-if="feature.component === 'switch'">当前值：{{ switchValue }}</template>
        <template v-else>通过点击检查是否被禁用/只读</template>
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="表单状态透传配置">
      <div class="pr7197-control-row">
        <label><input v-model="formDisabled" type="checkbox" /> 表单 disabled</label>
        <label><input v-model="formReadonly" type="checkbox" /> 表单 readonly</label>
      </div>
      <div class="pr7197-control-row">
        <button type="button" @click="formDisabled = !formDisabled; formReadonly = false">切换 disabled</button>
        <button type="button" @click="formReadonly = !formReadonly; formDisabled = false">切换 readonly</button>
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

const props = defineProps<{ feature: Pr7197Feature }>();

const formDisabled = ref(false);
const formReadonly = ref(false);
const rateValue = ref(3);
const searchValue = ref('');
const sliderValue = ref(30);
const stepperValue = ref(1);
const switchValue = ref(false);
const { logs, log } = useTestLog();

const labelText = computed(() => `表单内 ${props.feature.component}`);
</script>

<style lang="less" scoped>
.hook-demo-values {
  margin-top: 12px;
  font-size: 12px;
  color: #666;
}
</style>