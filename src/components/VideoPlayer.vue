<template>
  <div class="mb-4">
    <h2 class="font-medium mb-2">观看教育视频:</h2>
    <video :src="videoSrc" controls class="w-full rounded shadow"></video>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, PropType } from 'vue'

export default defineComponent({
  props: {
    type: { type: String as PropType<string>, required: true },
  },
  setup(props) {
    const videoSrc = computed(() => {
      switch (props.type) {
        case 'general':
          return '/videos/general.mp4'
        case 'regional':
          return '/videos/regional.mp4'
        case 'local':
          return '/videos/local.mp4'
        default:
          return ''
      }
    })
    return { videoSrc }
  },
})
</script>
