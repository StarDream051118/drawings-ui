<script lang="ts">
import {
  Comment,
  Fragment,
  Text,
  computed,
  defineComponent,
  h,
  provide,
  ref,
  watch,
  type PropType,
  type VNode,
} from 'vue'
import DwCheckbox from './DwCheckbox.vue'
import { CHECKBOX_GROUP, type CheckboxValue } from './context'

export default defineComponent({
  name: 'DwCheckboxGroup',

  props: {
    modelValue: { type: Array as PropType<CheckboxValue[]>, default: () => [] },
    disabled: { type: Boolean, default: false },
    sound: { type: Boolean, default: true },
  },

  emits: {
    'update:modelValue': (value: CheckboxValue[]) => Array.isArray(value),
    change: (value: CheckboxValue[]) => Array.isArray(value),
  },

  setup(props, { slots, emit }) {
    const values = ref<CheckboxValue[]>([...props.modelValue])

    watch(() => props.modelValue, (value) => {
      values.value = Array.isArray(value) ? [...value] : []
    })

    function toggle(value: CheckboxValue) {
      if (props.disabled) return
      const next = values.value.includes(value)
        ? values.value.filter(item => item !== value)
        : [...values.value, value]
      values.value = next
      emit('update:modelValue', next)
      emit('change', next)
    }

    provide(CHECKBOX_GROUP, {
      values,
      disabled: computed(() => props.disabled),
      sound: computed(() => props.sound),
      toggle,
    })

    let lastWarning = ''
    let childModelWarned = false

    function warnOnce(message: string) {
      if (lastWarning === message) return
      lastWarning = message
      console.warn(message)
    }

    // 收集插槽节点：展开 Fragment，丢掉注释和空白文本
    function collect(nodes: VNode[], out: VNode[]) {
      for (const node of nodes) {
        if (node.type === Fragment) {
          collect(node.children as VNode[], out)
        } else if (node.type === Comment) {
          continue
        } else if (node.type === Text && !String(node.children ?? '').trim()) {
          continue
        } else {
          out.push(node)
        }
      }
    }

    return () => {
      const children: VNode[] = []
      collect(slots.default?.() ?? [], children)

      if (children.length === 0) {
        warnOnce('[DrawingsUI] DwCheckboxGroup 内没有 DwCheckbox，已停止渲染。')
        return null
      }

      if (children.some(node => node.type !== DwCheckbox)) {
        warnOnce('[DrawingsUI] DwCheckboxGroup 的子元素只能是 DwCheckbox，检测到其它标签，已停止渲染。')
        return null
      }

      const childValues: CheckboxValue[] = []
      for (const node of children) {
        const value = node.props?.value
        if (value === undefined) {
          warnOnce('[DrawingsUI] DwCheckboxGroup 内的 DwCheckbox 缺少 value，已停止渲染。')
          return null
        }
        childValues.push(value as CheckboxValue)
      }

      const seen = new Set<CheckboxValue>()
      const duplicates: CheckboxValue[] = []
      for (const value of childValues) {
        if (seen.has(value)) {
          if (!duplicates.includes(value)) duplicates.push(value)
        } else {
          seen.add(value)
        }
      }
      if (duplicates.length > 0) {
        warnOnce(`[DrawingsUI] DwCheckboxGroup 检测到重复的 value：${duplicates.map(String).join('、')}，已停止渲染。`)
        return null
      }

      // 子项自己绑定 v-model 无效：group 统一托管，只提示不阻断
      const hasChildModel = children.some((node) => {
        const nodeProps = node.props
        return !!nodeProps && (nodeProps.modelValue !== undefined || nodeProps['onUpdate:modelValue'] !== undefined)
      })
      if (hasChildModel) {
        if (!childModelWarned) {
          childModelWarned = true
          console.warn('[DrawingsUI] DwCheckboxGroup 内的 DwCheckbox 忽略自身的 v-model，由 group 统一托管。')
        }
      } else {
        childModelWarned = false
      }

      lastWarning = ''

      return h('div', {
        class: 'dw-checkbox-group',
        role: 'group',
      }, children)
    }
  },
})
</script>

<style src="./checkbox-group.scss" />
