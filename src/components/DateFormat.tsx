import { useDateFormat } from '@vueuse/core';
import { defineComponent, PropType, ref, computed, watch } from 'vue';

export default defineComponent({
  props: {
    value: { type: [String, Number, Date], required: true },
    format: { type: String, default: 'YYYY/MM/DD HH:mm:ss' },
  },
  setup(props, { emit }) {
    // 传 getter 保持响应式，避免组件复用时时间停留在首次挂载值
    const date = useDateFormat(() => props.value, () => props.format);
    return () => date.value;
  },
});
