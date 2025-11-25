<template>
  <div class="home">
    <div class="home__header">
      <h1 class="home__title">Мои заметки</h1>
      <UiButton aria-label="Создать новую заметку" @click="createNote">+ Создать заметку</UiButton>
    </div>

    <div v-if="notesStore.notes.length === 0" class="home__empty">
      <p>У вас пока нет заметок</p>
      <p class="home__empty-hint">Создайте свою первую заметку, нажав кнопку выше</p>
    </div>

    <ul v-else class="home__grid" aria-label="Список заметок">
      <li v-for="note in notesStore.notes" :key="note.id">
        <NoteCard :note="note" @edit="editNote" @delete="confirmDelete" />
      </li>
    </ul>

    <UiModal v-model="showDeleteModal" title="Удалить заметку?" :close-on-overlay="false">
      <p>Вы уверены, что хотите удалить эту заметку? Это действие нельзя отменить.</p>
      <template #footer>
        <UiButton variant="secondary" @click="showDeleteModal = false">Отмена</UiButton>
        <UiButton variant="danger" @click="deleteNote">Удалить</UiButton>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
import { useNotesStore } from '~/stores/notes'

const router = useRouter()
const notesStore = useNotesStore()

const showDeleteModal = ref(false)
const noteToDelete = ref<string | null>(null)

onMounted(() => {
  notesStore.initFromStorage()
})

const createNote = () => {
  router.push('/note/new')
}

const editNote = (id: string) => {
  router.push(`/note/${id}`)
}

const confirmDelete = (id: string) => {
  noteToDelete.value = id
  showDeleteModal.value = true
}

const deleteNote = () => {
  if (noteToDelete.value) {
    notesStore.deleteNote(noteToDelete.value)
    noteToDelete.value = null
  }
  showDeleteModal.value = false
}
</script>

<style scoped lang="scss">
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-2xl);

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--spacing-2xl);
  }

  &__title {
    margin: 0;
    font-size: 2rem;
    font-weight: 700;
    background: var(--color-primary-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  &__empty {
    text-align: center;
    padding: 4rem var(--spacing-2xl);
    color: var(--color-gray-500);

    p {
      font-size: 1.25rem;
      margin: var(--spacing-sm) 0;
    }
  }

  &__empty-hint {
    font-size: 1rem !important;
    color: var(--color-gray-400);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: var(--spacing-xl);
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      display: contents;
    }
  }
}

@media (max-width: 768px) {
  .home {
    padding: var(--spacing-lg);

    &__header {
      flex-direction: column;
      gap: var(--spacing-lg);
      align-items: stretch;
    }

    &__title {
      text-align: center;
      font-size: 1.5rem;
    }
  }
}
</style>
