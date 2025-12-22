<template>
  <el-form ref="formRef" label-width="60px" :rules="rules" :model="phone">
    <el-form-item label="手机号" prop="num">
      <el-input v-model="phone.num" />
    </el-form-item>
    <el-form-item label="验证码" prop="code">
      <div class="get-code">
        <el-input v-model="phone.code" />
        <el-button type="primary" class="get-btn">获取验证码</el-button>
      </div>
    </el-form-item>
  </el-form>
</template>

<script lang="ts">
import { defineComponent, reactive, ref } from "vue";
import { rules } from "../config/account-config";

export default defineComponent({
  name: "LoginPhone",
  setup() {
    const phone = reactive({
      num: "",
      code: "",
    });

    const formRef = ref();

    const loginAction = () => {
      formRef.value?.validate((valid: any) => {
        if (valid) {
          console.log("真正执行登录逻辑");
        }
      });
    };

    return {
      phone,
      rules,
      loginAction,
      formRef,
    };
  },
});
</script>

<style scoped>
.get-code {
  display: flex;
}

.get-btn {
  margin-left: 8px;
}
</style>
