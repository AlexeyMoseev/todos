<template>
  <div :class="['item', { 'item--completed': modelValue.completed }]">
    <input
      :id="`todo-${modelValue.id}`"
      type="checkbox"
      :checked="modelValue.completed"
      class="item__checkbox"
      @change="handleToggle"
    />
    <label :for="`todo-${modelValue.id}`" class="item__checkbox-label">
      <span class="sr-only">Отметить задачу</span>
    </label>

    <input
      v-if="isEditing"
      ref="inputRef"
      v-model="editText"
      type="text"
      class="item__input"
      aria-label="Редактировать текст задачи"
      @blur="saveEdit"
      @keyup.enter="saveEdit"
      @keyup.esc="cancelEdit"
    />
    <span v-else class="item__text" @dblclick="startEdit">
      {{ modelValue.text }}
    </span>

    <div class="item__actions">
      <button
        v-if="!isEditing"
        class="item__action item__action--edit"
        title="Редактировать"
        aria-label="Редактировать задачу"
        @click="startEdit"
      >
        ✏️
      </button>
      <button
        class="item__action item__action--delete"
        title="Удалить"
        aria-label="Удалить задачу"
        @click="handleDelete"
      >
        🗑️
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TodoItem } from '~/types'

interface Props {
  modelValue: TodoItem
}

const props = defineProps<Props>()

const emit = defineEmits<{
  toggle: [id: string]
  update: [id: string, text: string]
  delete: [id: string]
}>()

const isEditing = ref(false)
const editText = ref('')
const inputRef = ref<HTMLInputElement | null>(null)

const handleToggle = () => {
  emit('toggle', props.modelValue.id)
}

const startEdit = () => {
  isEditing.value = true
  editText.value = props.modelValue.text
  nextTick(() => {
    inputRef.value?.focus()
  })
}

const saveEdit = () => {
  if (editText.value.trim()) {
    emit('update', props.modelValue.id, editText.value.trim())
  }
  isEditing.value = false
}

const cancelEdit = () => {
  isEditing.value = false
  editText.value = ''
}

const handleDelete = () => {
  emit('delete', props.modelValue.id)
}
</script>

<style scoped lang="scss">
.item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background: white;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);

  &:hover {
    background: var(--color-gray-50);

    .item__actions {
      opacity: 1;
    }
  }

  &--completed {
    .item__text {
      text-decoration: line-through;
      color: var(--color-gray-400);
    }
  }

  &__checkbox {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    pointer-events: none;

    &:checked + .item__checkbox-label::after {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }

  &__checkbox-label {
    position: relative;
    width: 20px;
    height: 20px;
    border: 2px solid var(--color-gray-300);
    border-radius: var(--radius-sm);
    cursor: pointer;
    flex-shrink: 0;
    transition: all var(--transition-fast);
    display: flex;
    align-items: center;
    justify-content: center;

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border-width: 0;
    }

    &:hover {
      border-color: var(--color-primary);
    }

    &::after {
      content: '✓';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0);
      color: var(--color-primary);
      font-weight: bold;
      font-size: 14px;
      line-height: 1;
      opacity: 0;
      transition: all var(--transition-fast);
    }
  }

  &__text {
    flex: 1;
    color: var(--color-gray-700);
    word-break: break-word;
  }

  &__input {
    flex: 1;
    padding: var(--spacing-xs) var(--spacing-sm);
    border: 2px solid var(--color-primary);
    border-radius: var(--radius-sm);
    font-size: 1rem;
    outline: none;
  }

  &__actions {
    display: flex;
    gap: var(--spacing-sm);
    opacity: 0;
    transition: opacity var(--transition-fast);
  }

  &__action {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.125rem;
    padding: var(--spacing-xs);
    border-radius: var(--radius-sm);
    transition: all var(--transition-fast);

    &:hover {
      transform: scale(1.1);
    }

    &--edit:hover {
      background: #eff6ff;
    }

    &--delete:hover {
      background: #fee;
    }
  }
}

@media (max-width: 768px) {
  .item__actions {
    opacity: 1;
  }
}
</style>
