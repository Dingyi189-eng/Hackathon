<template>
  <div class="h-screen flex flex-col">
    <header class="bg-gray-100 p-4 shadow">
      <h1 class="text-xl font-bold">Preoperative Anesthesia Patient Educator</h1>
    </header>

    <main class="flex flex-1">
      <!-- 左边视频区 3/4 -->
      <div class="flex-[3] p-4">
        <VideoPlayer :type="selectedAnesthesia" />
        <AnesthesiaSelector class="mt-4" @select="onSelectAnesthesia" />
      </div>

      <!-- 右边聊天区 1/4 -->
      <div class="flex-1 p-4">
        <h2 class="font-semibold mb-2">AI 问答助手</h2>
        <div class="flex flex-col h-full">
          <div class="flex-1 overflow-y-auto rounded p-2 mb-2" ref="chatBox">
            <div
              v-for="(msg, index) in messages"
              :key="index"
              :class="msg.role === 'user' ? 'text-right' : 'text-left'"
            >
              <p
                class="p-2 rounded inline-block"
                :class="msg.role === 'user' ? 'bg-blue-100' : 'bg-gray-200'"
              >
                {{ msg.content }}
              </p>
            </div>
          </div>

          <div class="flex space-x-2">
            <input
              v-model="inputMessage"
              type="text"
              placeholder="输入你的问题..."
              class="flex-1 border p-2 rounded"
              @keyup.enter="sendMessage"
            />
            <button @click="sendMessage" class="bg-blue-500 text-white px-4 py-2 rounded">
              发送
            </button>
          </div>
        </div>
      </div>
    </main>

    <footer class="p-4 border-t border-gray-300 text-right">
      <button @click="goToSign" class="bg-green-500 text-white px-6 py-2 rounded">
        下一步：签署
      </button>
    </footer>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import VideoPlayer from '../components/VideoPlayer.vue'
import AnesthesiaSelector from '../components/AnesthesiaSelector.vue'

export default defineComponent({
  components: { VideoPlayer, AnesthesiaSelector },
  setup() {
    const router = useRouter()
    const selectedAnesthesia = ref('general')

    const onSelectAnesthesia = (type: string) => {
      selectedAnesthesia.value = type
    }

    const messages = ref<{ role: string; content: string }[]>([])
    const inputMessage = ref('')
    const chatBox = ref<HTMLDivElement | null>(null)

    const sendMessage = () => {
      if (!inputMessage.value.trim()) return
      messages.value.push({ role: 'user', content: inputMessage.value })
      setTimeout(() => {
        messages.value.push({
          role: 'ai',
          content: `AI 回答：你问的是 "${inputMessage.value}" 吗？`,
        })
        nextTick(() => {
          chatBox.value?.scrollTo(0, chatBox.value.scrollHeight)
        })
      }, 500)
      inputMessage.value = ''
    }

    const goToSign = () => {
      router.push('/sign')
    }

    return {
      selectedAnesthesia,
      onSelectAnesthesia,
      messages,
      inputMessage,
      sendMessage,
      chatBox,
      goToSign,
    }
  },
})
</script>
