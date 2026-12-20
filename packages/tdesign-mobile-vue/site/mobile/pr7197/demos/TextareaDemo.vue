<template>
  <div>
    <div class="pr7197-demo-block">
      <t-form
        ref="formRef"
        :data="formData"
        :rules="rules"
        :disabled="disabled"
        :readonly="readonly"
        show-error-message
        @submit="onSubmit"
        @reset="onReset"
      >
        <t-form-item label="描述" name="desc">
          <t-textarea
            v-model="formData.desc"
            placeholder="请输入描述"
            :maxlength="maxlength > 0 ? maxlength : undefined"
            :autosize="autosize"
            @blur="log('textarea blur', formData.desc)"
            @change="onChange"
            @focus="log('textarea focus')"
          />
        </t-form-item>
      </t-form>
      <div class="textarea-demo-actions">
        <t-button size="small" theme="primary" variant="outline" @click="callValidate">validate()</t-button>
        <t-button size="small" theme="default" variant="outline" @click="callClearValidate">clearValidate()</t-button>
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="文本域测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="readonly" type="checkbox" /> readonly</label>
        <label><input v-model="required" type="checkbox" /> desc 必填规则</label>
        <label><input v-model="autosize" type="checkbox" /> autosize</label>
      </div>
      <div class="pr7197-control-row">
        <label>maxlength（0 为不限）{{ maxlength }} <input v-model.number="maxlength" type="range" min="0" max="100" step="5" /></label>
      </div>
      <div class="pr7197-control-row">
        <label>
          数据 desc
          <input v-model="formData.desc" type="text" />
        </label>
        <button type="button" @click="formData.desc = ''">清空数据</button>
      </div>
    </FloatingPanel>
  </div>
</template>

<script lang="ts" setup>
import { computed, reactive, ref } from 'vue';
import type { Pr7197Feature } from '../features';
import { useTestLog } from '../utils';
import EventLog from '../EventLog.vue';
import FloatingPanel from '../FloatingPanel.vue';

defineProps<{ feature: Pr7197Feature }>();

const formRef = ref<any>(null);
const formData = reactive({ desc: '' });
const disabled = ref(false);
const readonly = ref(false);
const required = ref(true);
const autosize = ref(false);
const maxlength = ref(0);
const { logs, log } = useTestLog();

const rules = computed(() => ({
  desc: required.value
    ? [
        { required: true, message: '请输入描述', trigger: 'blur' },
        { min: 5, message: '描述至少 5 个字符', trigger: 'blur' },
      ]
    : [],
}));

const onChange = (val: unknown) => {
  log('textarea change', val);
};

const onSubmit = (context: unknown) => {
  log('form submit', formData, { validateResult: (context as any)?.validateResult });
};

const onReset = () => {
  log('form reset', formData);
};

const callValidate = async () => {
  const result = await formRef.value?.validate();
  log('validate()', result);
};

const callClearValidate = () => {
  formRef.value?.clearValidate();
  log('clearValidate()');
};
</script>

<style lang="less" scoped>
.textarea-demo-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}
</style>