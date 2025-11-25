<template>
  <button
    :class="['ui-button', `ui-button--${variant}`, { 'ui-button--disabled': disabled }]"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false
})

const emit = defineEmits<{
  click: []
}>()

const handleClick = () => {
  emit('click')
}
</script>

<style scoped lang="scss">
.ui-button {
  padding: var(--spacing-md) var(--spacing-xl);
  border: none;
  border-radius: var(--radius-md);
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: fit-content;

  &:hover:not(&--disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &:active:not(&--disabled) {
    transform: translateY(0);
  }

  &--primary {
    background: var(--color-primary-gradient);
    color: #ffffff;
    font-weight: 600;
    box-shadow: 0 2px 4px rgba(5, 150, 105, 0.2);
  }

  &--secondary {
    background: var(--color-gray-100);
    color: var(--color-gray-700);

    &:hover:not(.ui-button--disabled) {
      background: var(--color-gray-200);
    }
  }

  &--danger {
    background: var(--color-danger-gradient);
    color: #ffffff;
    font-weight: 600;
    box-shadow: 0 2px 4px rgba(220, 38, 38, 0.2);
  }

  &--ghost {
    background: #ffffff;
    color: var(--color-primary);
    border: 2px solid var(--color-primary);
    font-weight: 600;
    font-size: 1.25rem;
    padding: var(--spacing-sm) var(--spacing-lg);
    min-width: 2.5rem;

    &:hover:not(.ui-button--disabled) {
      background: var(--color-primary);
      color: #ffffff;
    }
  }

  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

@media (max-width: 768px) {
  .ui-button {
    padding: 0.625rem 1rem;
    font-size: 0.875rem;
  }
}

@media (max-width: 480px) {
  .ui-button {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: 0.8125rem;
    max-width: 100%;
  }
}
</style>
