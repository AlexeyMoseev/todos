<template>
  <div class="note-card">
    <div class="note-card__header">
      <h3 class="note-card__title">{{ note.title }}</h3>
      <div class="note-card__actions">
        <button
          class="note-card__action note-card__action--edit"
          title="Редактировать"
          aria-label="Редактировать заметку"
          @click="handleEdit"
        >
          ✏️
        </button>
        <button
          class="note-card__action note-card__action--delete"
          title="Удалить"
          aria-label="Удалить заметку"
          @click="handleDelete"
        >
          🗑️
        </button>
      </div>
    </div>

    <div v-if="note.todos.length > 0" class="note-card__todos">
      <div v-for="todo in displayTodos" :key="todo.id" class="note-card__todo">
        <span
          :class="['note-card__todo-checkbox', { checked: todo.completed }]"
          aria-hidden="true"
        />
        <span :class="['note-card__todo-text', { completed: todo.completed }]">
          {{ todo.text }}
        </span>
      </div>
      <div v-if="note.todos.length > maxTodos" class="note-card__more">
        и ещё {{ note.todos.length - maxTodos }}...
      </div>
    </div>

    <div v-else class="note-card__empty">Нет задач</div>

    <div class="note-card__footer">
      <span class="note-card__date">{{ formattedDate }}</span>
      <span class="note-card__stats">{{ completedCount }}/{{ note.todos.length }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types'
import { formatDate } from '~/utils/formatDate'

interface Props {
  note: Note
  maxTodos?: number
}

const props = withDefaults(defineProps<Props>(), {
  maxTodos: 3
})

const emit = defineEmits<{
  edit: [id: string]
  delete: [id: string]
}>()

const displayTodos = computed(() => props.note.todos.slice(0, props.maxTodos))

const completedCount = computed(() => props.note.todos.filter((t) => t.completed).length)

const formattedDate = computed(() => formatDate(props.note.updatedAt))

const handleEdit = () => {
  emit('edit', props.note.id)
}

const handleDelete = () => {
  emit('delete', props.note.id)
}
</script>

<style scoped lang="scss">
.note-card {
  background: white;
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all var(--transition-normal);
  cursor: pointer;
  border: 2px solid transparent;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(5, 150, 105, 0.15);
    border-color: var(--color-primary);

    .note-card__actions {
      opacity: 1;
    }
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: var(--spacing-lg);
  }

  &__title {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--color-gray-800);
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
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
    font-size: 1.25rem;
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

  &__todos {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-lg);
  }

  &__todo {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
  }

  &__todo-checkbox {
    width: 16px;
    height: 16px;
    border: 2px solid var(--color-gray-300);
    border-radius: 3px;
    flex-shrink: 0;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    &.checked::after {
      content: '✓';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: var(--color-primary);
      font-size: 0.75rem;
      font-weight: bold;
      line-height: 1;
    }
  }

  &__todo-text {
    color: var(--color-gray-600);
    font-size: 0.875rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;

    &.completed {
      text-decoration: line-through;
      color: var(--color-gray-400);
    }
  }

  &__more {
    color: var(--color-gray-400);
    font-size: 0.875rem;
    font-style: italic;
    margin-top: var(--spacing-xs);
  }

  &__empty {
    color: var(--color-gray-400);
    font-style: italic;
    text-align: center;
    padding: var(--spacing-lg) 0;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: var(--spacing-lg);
    border-top: 1px solid var(--color-gray-200);
  }

  &__date {
    font-size: 0.875rem;
    color: var(--color-gray-500);
  }

  &__stats {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--color-primary);
  }
}

@media (max-width: 768px) {
  .note-card {
    padding: var(--spacing-lg);

    &__actions {
      opacity: 1;
    }

    &__title {
      font-size: 1.125rem;
    }
  }
}
</style>
