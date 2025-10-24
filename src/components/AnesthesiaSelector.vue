<template>
  <div class="mb-4">
    <label class="block font-medium mb-2">选择麻醉类型:</label>
    <select @change="onChange" class="border p-2 rounded w-full">
      <option value="">--请选择--</option>
      <option value="general">全身麻醉</option>
      <option value="regional">区域麻醉</option>
      <option value="local">局部麻醉</option>
    </select>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  emits: ['select'],
  setup(_, { emit }) {
    const onChange = (event: Event) => {
      const value = (event.target as HTMLSelectElement).value
      emit('select', value)
    }
    return { onChange }
  },
})
</script>
