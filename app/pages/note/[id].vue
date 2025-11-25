<template>
  <div class="note-edit">
    <div v-if="!editingNote" class="note-edit__loading">Загрузка...</div>

    <template v-else>
      <div class="note-edit__header">
        <UiButton variant="ghost" aria-label="Вернуться к списку заметок" @click="goBack"
          >← Назад</UiButton
        >
        <div class="note-edit__actions">
          <UiButton
            variant="ghost"
            :disabled="!notesStore.canUndo(actualNoteId)"
            title="Отменить (Ctrl+Z)"
            aria-label="Отменить последнее действие"
            @click="handleUndo"
          >
            ↩
          </UiButton>
          <UiButton
            variant="ghost"
            :disabled="!notesStore.canRedo(actualNoteId)"
            title="Повторить (Ctrl+Shift+Z)"
            aria-label="Повторить отмененное действие"
            @click="handleRedo"
          >
            ↪
          </UiButton>
          <UiButton
            v-if="!isNewNote"
            variant="danger"
            aria-label="Удалить заметку"
            @click="confirmDelete"
            >Удалить</UiButton
          >
          <UiButton aria-label="Сохранить заметку" @click="saveNote">Сохранить</UiButton>
        </div>
      </div>

      <div class="note-edit__content">
        <div class="note-edit__title-wrapper">
          <input
            v-model="editingNote.title"
            type="text"
            class="note-edit__title"
            :class="{ 'note-edit__title--error': titleError }"
            placeholder="Название заметки"
            aria-label="Название заметки"
            maxlength="100"
            @input="handleTitleChange"
          />
          <span v-if="titleError" class="note-edit__error">{{ titleError }}</span>
        </div>

        <div class="note-edit__todos">
          <h3 class="note-edit__todos-title">Задачи</h3>

          <div v-if="editingNote.todos.length > 0" class="note-edit__todos-list">
            <TodoItemComponent
              v-for="todo in editingNote.todos"
              :key="todo.id"
              :model-value="todo"
              @toggle="handleToggleTodo"
              @update="handleUpdateTodo"
              @delete="handleDeleteTodo"
            />
          </div>

          <div class="note-edit__add-todo">
            <div class="note-edit__add-input-wrapper">
              <input
                ref="newTodoInput"
                v-model="newTodoText"
                type="text"
                class="note-edit__add-input"
                :class="{ 'note-edit__add-input--error': todoError }"
                placeholder="Добавить новую задачу..."
                aria-label="Текст новой задачи"
                maxlength="200"
                @keyup.enter="addTodo"
              />
              <span v-if="todoError" class="note-edit__error">{{ todoError }}</span>
            </div>
            <UiButton :disabled="!newTodoText.trim()" aria-label="Добавить задачу" @click="addTodo"
              >Добавить</UiButton
            >
          </div>
        </div>
      </div>

      <UiModal v-model="showCancelModal" title="Отменить редактирование?" :close-on-overlay="false">
        <p>У вас есть несохраненные изменения. Вы уверены, что хотите выйти без сохранения?</p>
        <template #footer>
          <UiButton variant="secondary" @click="showCancelModal = false"
            >Продолжить редактирование</UiButton
          >
          <UiButton variant="danger" @click="cancelEditing">Выйти без сохранения</UiButton>
        </template>
      </UiModal>

      <UiModal v-model="showDeleteModal" title="Удалить заметку?" :close-on-overlay="false">
        <p>Вы уверены, что хотите удалить эту заметку? Это действие нельзя отменить.</p>
        <template #footer>
          <UiButton variant="secondary" @click="showDeleteModal = false">Отмена</UiButton>
          <UiButton variant="danger" @click="deleteNote">Удалить</UiButton>
        </template>
      </UiModal>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useNotesStore } from '~/stores/notes'
import type { Note } from '~/types'
import { validateText } from '~/utils/validation'

const route = useRoute()
const router = useRouter()
const notesStore = useNotesStore()

const noteId = route.params.id as string
const isNewNote = ref(noteId === 'new')
const actualNoteId = ref(noteId)
const editingNote = ref<Note | null>(null)
const newTodoText = ref('')
const newTodoInput = ref<HTMLInputElement | null>(null)
const showCancelModal = ref(false)
const showDeleteModal = ref(false)
const titleError = ref('')
const todoError = ref('')

onMounted(() => {
  notesStore.initFromStorage()

  if (isNewNote.value) {
    // Создаем временную заметку для редактирования
    const tempNote: Note = {
      id: 'temp-' + Date.now(),
      title: '',
      todos: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
    actualNoteId.value = tempNote.id
    // Используем store для управления историей
    notesStore.startEditingTemp(tempNote)
    editingNote.value = notesStore.getEditingNote(actualNoteId.value)
  } else {
    const note = notesStore.getNoteById(noteId)

    if (!note) {
      router.push('/')
      return
    }

    notesStore.startEditing(noteId)
    editingNote.value = notesStore.getEditingNote(noteId)
  }
})

const handleTitleChange = () => {
  titleError.value = ''
  if (editingNote.value) {
    notesStore.updateTitle(actualNoteId.value, editingNote.value.title)
    editingNote.value = notesStore.getEditingNote(actualNoteId.value)
  }
}

const validateTitle = (): boolean => {
  if (!editingNote.value) return false

  const error = validateText(editingNote.value.title, {
    maxLength: 100,
    fieldName: 'Название заметки'
  })

  titleError.value = error
  return !error
}

const addTodo = () => {
  const text = newTodoText.value.trim()
  const error = validateText(text, {
    maxLength: 200,
    fieldName: 'Текст задачи'
  })

  todoError.value = error
  if (error) return

  notesStore.addTodo(actualNoteId.value, text)
  editingNote.value = notesStore.getEditingNote(actualNoteId.value)

  newTodoText.value = ''
  nextTick(() => {
    newTodoInput.value?.focus()
  })
}

const handleToggleTodo = (todoId: string) => {
  if (!editingNote.value) return

  const todo = editingNote.value.todos.find((t) => t.id === todoId)
  if (todo) {
    notesStore.updateTodo(actualNoteId.value, todoId, { completed: !todo.completed })
    editingNote.value = notesStore.getEditingNote(actualNoteId.value)
  }
}

const handleUpdateTodo = (todoId: string, text: string) => {
  if (!text.trim()) return
  if (text.length > 200) return

  notesStore.updateTodo(actualNoteId.value, todoId, { text })
  editingNote.value = notesStore.getEditingNote(actualNoteId.value)
}

const handleDeleteTodo = (todoId: string) => {
  notesStore.deleteTodo(actualNoteId.value, todoId)
  editingNote.value = notesStore.getEditingNote(actualNoteId.value)
}

const handleUndo = () => {
  const state = notesStore.undo(actualNoteId.value)
  if (state) {
    editingNote.value = state
  }
}

const handleRedo = () => {
  const state = notesStore.redo(actualNoteId.value)
  if (state) {
    editingNote.value = state
  }
}

const saveNote = () => {
  if (!validateTitle()) return

  if (isNewNote.value) {
    // Сохраняем временную заметку как реальную
    const history = notesStore.editHistory.get(actualNoteId.value)
    if (history) {
      notesStore.createNoteWithData(history.present.title, history.present.todos)
      notesStore.cancelEditing(actualNoteId.value)
    }
  } else {
    notesStore.saveEditedNote(noteId)
  }

  router.push('/')
}

const goBack = () => {
  showCancelModal.value = true
}

const cancelEditing = () => {
  notesStore.cancelEditing(actualNoteId.value)
  router.push('/')
}

const confirmDelete = () => {
  if (isNewNote.value) return
  showDeleteModal.value = true
}

const deleteNote = () => {
  notesStore.deleteNote(noteId)
  router.push('/')
}

// Keyboard shortcuts - должны быть после объявления функций
useKeyboardShortcuts({
  undo: handleUndo,
  redo: handleRedo,
  save: saveNote
})
</script>

<style scoped lang="scss">
.note-edit {
  max-width: 800px;
  margin: 0 auto;
  padding: var(--spacing-2xl);
  min-height: 100vh;

  &__loading {
    text-align: center;
    padding: 4rem;
    font-size: 1.25rem;
    color: var(--color-gray-500);
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--spacing-2xl);
    gap: var(--spacing-lg);
  }

  &__actions {
    display: flex;
    gap: var(--spacing-sm);
  }

  &__content {
    background: white;
    border-radius: var(--radius-lg);
    padding: var(--spacing-2xl);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  &__title-wrapper {
    margin-bottom: var(--spacing-2xl);
  }

  &__title {
    width: 100%;
    font-size: 1.75rem;
    font-weight: 700;
    border: none;
    outline: none;
    padding: var(--spacing-sm);
    border-bottom: 2px solid transparent;
    transition: border-color var(--transition-fast);

    &:focus {
      border-bottom-color: var(--color-accent);
    }

    &::placeholder {
      color: var(--color-gray-300);
    }

    &--error {
      border-bottom-color: var(--color-danger);
    }
  }

  &__error {
    display: block;
    color: var(--color-danger);
    font-size: 0.875rem;
    margin-top: var(--spacing-xs);
    padding-left: var(--spacing-sm);
  }

  &__todos {
    &-title {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: var(--spacing-lg);
      color: var(--color-gray-700);
    }

    &-list {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-sm);
      margin-bottom: var(--spacing-xl);
    }
  }

  &__add-todo {
    display: flex;
    gap: var(--spacing-md);
    padding-top: var(--spacing-lg);
    border-top: 2px dashed var(--color-gray-200);
  }

  &__add-input-wrapper {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__add-input {
    width: 100%;
    padding: var(--spacing-md) var(--spacing-lg);
    border: 2px solid var(--color-gray-200);
    border-radius: var(--radius-md);
    font-size: 1rem;
    outline: none;
    transition: border-color var(--transition-fast);

    &:focus {
      border-color: var(--color-accent);
    }

    &::placeholder {
      color: var(--color-gray-400);
    }

    &--error {
      border-color: var(--color-danger);
    }
  }
}

@media (max-width: 768px) {
  .note-edit {
    padding: var(--spacing-lg);

    &__header {
      flex-direction: column;
      align-items: stretch;
    }

    &__actions {
      flex-wrap: wrap;
      gap: var(--spacing-md);

      button:nth-child(1),
      button:nth-child(2) {
        flex: 0 0 calc(50% - var(--spacing-sm));
      }

      button:nth-child(3) {
        flex: 0 0 calc(50% - var(--spacing-sm));
      }

      button:nth-child(4) {
        flex: 0 0 calc(50% - var(--spacing-sm));
      }

      // Когда только 3 кнопки (нет кнопки удалить)
      button:nth-child(3):last-child {
        flex: 1 1 100%;
      }
    }

    &__content {
      padding: var(--spacing-lg);
    }

    &__title {
      font-size: 1.5rem;
    }

    &__add-todo {
      flex-direction: column;
      gap: var(--spacing-sm);
    }
  }
}

@media (max-width: 480px) {
  .note-edit {
    &__actions {
      button {
        flex: 1;
        min-width: 0;
      }
    }
  }
}
</style>
