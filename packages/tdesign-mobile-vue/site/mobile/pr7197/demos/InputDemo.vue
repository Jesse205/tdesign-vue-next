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
        <t-form-item label="用户名" name="name">
          <t-input
            v-model="formData.name"
            placeholder="请输入用户名"
            clearable
            @blur="log('input blur', formData.name)"
            @change="onChange"
            @clear="log('input clear')"
          />
        </t-form-item>
      </t-form>
      <div class="input-demo-actions">
        <t-button size="small" theme="primary" variant="outline" @click="callValidate">validate()</t-button>
        <t-button size="small" theme="default" variant="outline" @click="callClearValidate">clearValidate()</t-button>
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="输入框测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="readonly" type="checkbox" /> readonly</label>
        <label><input v-model="required" type="checkbox" /> name 必填规则</label>
      </div>
      <div class="pr7197-control-row">
        <label>
          数据 name
          <input v-model="formData.name" type="text" />
        </label>
        <button type="button" @click="formData.name = ''">清空数据</button>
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
const formData = reactive({ name: '' });
const disabled = ref(false);
const readonly = ref(false);
const required = ref(true);
const { logs, log } = useTestLog();

const rules = computed(() => ({
  name: required.value
    ? [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, message: '用户名至少 3 个字符', trigger: 'blur' },
      ]
    : [],
}));

const onChange = (val: unknown) => {
  log('input change', val);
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
.input-demo-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}
</style>