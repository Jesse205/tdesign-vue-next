<template>
  <div>
    <div class="pr7197-demo-block">
      <t-form
        ref="formRef"
        :data="formData"
        :rules="rules"
        :disabled="disabled"
        :readonly="readonly"
        :label-align="labelAlign"
        :label-width="`${labelWidth}px`"
        :content-align="contentAlign"
        :required-mark="requiredMark"
        :required-mark-position="requiredMarkPosition"
        :colon="colon"
        :show-error-message="showErrorMessage"
        :prevent-submit-default="preventSubmitDefault"
        scroll-to-first-error="smooth"
        :error-message="customError ? errorMessageConfig : undefined"
        @submit="onSubmit"
        @reset="onReset"
      >
        <t-form-item label="用户名" name="name">
          <t-input v-model="formData.name" placeholder="请输入用户名（至少 3 位）" clearable />
        </t-form-item>
        <t-form-item label="邮箱" name="email">
          <t-input v-model="formData.email" placeholder="请输入邮箱" clearable />
        </t-form-item>
        <t-form-item label="描述" name="desc">
          <t-textarea v-model="formData.desc" placeholder="请输入描述（选填）" />
        </t-form-item>
        <div class="form-demo-actions">
          <t-button theme="primary" type="submit" block>提交</t-button>
          <t-button theme="default" type="reset" block>重置</t-button>
        </div>
      </t-form>
    </div>

    <div class="pr7197-demo-block">
      <div class="pr7197-block-title">实例方法</div>
      <div class="form-demo-methods">
        <t-button size="small" theme="primary" variant="outline" @click="callValidate">validate()</t-button>
        <t-button size="small" theme="default" variant="outline" @click="callClearValidate">clearValidate()</t-button>
        <t-button size="small" theme="default" variant="outline" @click="callSetValidateMessage">setValidateMessage()</t-button>
      </div>
    </div>

    <EventLog :logs="logs" />

    <FloatingPanel title="表单测试配置">
      <div class="pr7197-control-row">
        <label><input v-model="disabled" type="checkbox" /> disabled</label>
        <label><input v-model="readonly" type="checkbox" /> readonly</label>
        <label><input v-model="requiredMark" type="checkbox" /> requiredMark</label>
        <label><input v-model="colon" type="checkbox" /> colon</label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="showErrorMessage" type="checkbox" /> showErrorMessage</label>
        <label><input v-model="customError" type="checkbox" /> 自定义 errorMessage</label>
        <label><input v-model="preventSubmitDefault" type="checkbox" /> preventSubmitDefault</label>
      </div>
      <div class="pr7197-control-row">
        <label>
          labelAlign
          <select v-model="labelAlign">
            <option value="left">left</option>
            <option value="right">right</option>
            <option value="top">top</option>
          </select>
        </label>
        <label>
          contentAlign
          <select v-model="contentAlign">
            <option value="left">left</option>
            <option value="center">center</option>
            <option value="right">right</option>
          </select>
        </label>
        <label>
          requiredMarkPosition
          <select v-model="requiredMarkPosition">
            <option value="left">left</option>
            <option value="right">right</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label>labelWidth {{ labelWidth }}px <input v-model.number="labelWidth" type="range" min="50" max="120" step="2" /></label>
        <label>
          scrollToFirstError
          <select v-model="scrollToFirstError">
            <option value="">空</option>
            <option value="smooth">smooth</option>
            <option value="auto">auto</option>
          </select>
        </label>
      </div>
      <div class="pr7197-control-row">
        <label>
          数据 name
          <input v-model="formData.name" type="text" />
        </label>
        <label>
          email
          <input v-model="formData.email" type="text" />
        </label>
      </div>
      <div class="pr7197-control-row">
        <label><input v-model="requiresName" type="checkbox" /> name 必填规则</label>
        <label><input v-model="requiresEmail" type="checkbox" /> email 规则</label>
        <label><input v-model="requiresDesc" type="checkbox" /> desc 必填规则</label>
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
const formData = reactive({
  name: '',
  email: '',
  desc: '',
});
const requiresName = ref(true);
const requiresEmail = ref(true);
const requiresDesc = ref(false);
const disabled = ref(false);
const readonly = ref(false);
const labelAlign = ref<'left' | 'right' | 'top'>('left');
const labelWidth = ref(80);
const contentAlign = ref<'left' | 'center' | 'right'>('left');
const requiredMark = ref(true);
const requiredMarkPosition = ref<'left' | 'right'>('right');
const colon = ref(false);
const showErrorMessage = ref(true);
const customError = ref(false);
const preventSubmitDefault = ref(true);
const scrollToFirstError = ref<'' | 'smooth' | 'auto'>('smooth');
const errorMessageConfig = { pattern: '自定义文案：${name}仅支持小写字母和数字' };
const { logs, log } = useTestLog();

const rules = computed(() => ({
  name: requiresName.value
    ? [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, message: '用户名至少 3 个字符', trigger: 'blur' },
        { pattern: /^[a-z0-9_]+$/, trigger: 'blur' },
      ]
    : [],
  email: requiresEmail.value
    ? [
        { required: true, message: '请输入邮箱', trigger: 'blur' },
        { email: true, message: '邮箱格式不正确', trigger: 'blur' },
      ]
    : [],
  desc: requiresDesc.value ? [{ required: true, message: '请输入描述', trigger: 'blur' }] : [],
}));

const onSubmit = (context: unknown) => {
  log('submit', formData, {
    validateResult: (context as any)?.validateResult,
    firstError: (context as any)?.firstError,
  });
};

const onReset = () => {
  log('reset', formData);
};

const callValidate = async () => {
  const result = await formRef.value?.validate();
  log('validate()', result);
};

const callClearValidate = () => {
  formRef.value?.clearValidate();
  log('clearValidate()');
};

const callSetValidateMessage = () => {
  formRef.value?.setValidateMessage({ name: [{ message: '手动设置的校验信息' }] });
  log('setValidateMessage()');
};
</script>

<style lang="less" scoped>
.form-demo-actions,
.form-demo-methods {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.form-demo-actions {
  margin-top: 12px;
}
</style>