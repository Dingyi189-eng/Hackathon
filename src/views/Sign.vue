<template>
  <div class="h-screen flex flex-col items-center justify-center">
    <h1 class="text-2xl font-bold mb-4">签署界面</h1>
    <p>这里可以放电子签名表单或者确认按钮</p>
    <button @click="goBack" class="mt-4 bg-blue-500 text-white px-6 py-2 rounded">返回主页</button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useRouter } from 'vue-router'

export default defineComponent({
  setup() {
    const router = useRouter()
    const goBack = () => router.push('/')
    return { goBack }
  },
})
</script>
