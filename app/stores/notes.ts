// Note: Using JSON.parse(JSON.stringify()) instead of structuredClone
// because structuredClone doesn't work with Pinia reactive proxies

import { defineStore } from 'pinia'
import { v4 as uuidv4 } from 'uuid'
import type { Note, TodoItem, NoteHistory } from '~/types'

const STORAGE_KEY = 'notes-app-data'

export const useNotesStore = defineStore('notes', {
  state: () => ({
    notes: [] as Note[],
    editHistory: new Map<string, NoteHistory>()
  }),

  getters: {
    getNoteById: (state) => (id: string) => {
      return state.notes.find((note) => note.id === id)
    },

    getAllNotes: (state) => state.notes,

    canUndo: (state) => (noteId: string) => {
      const history = state.editHistory.get(noteId)
      return history ? history.past.length > 0 : false
    },

    canRedo: (state) => (noteId: string) => {
      const history = state.editHistory.get(noteId)
      return history ? history.future.length > 0 : false
    }
  },

  actions: {
    // Инициализация из localStorage
    initFromStorage() {
      if (import.meta.client) {
        try {
          const stored = localStorage.getItem(STORAGE_KEY)
          if (stored) {
            const data = JSON.parse(stored)
            this.notes = data.notes || []
          }
        } catch (error) {
          console.error('Error loading from localStorage:', error)
        }
      }
    },

    // Сохранение в localStorage
    saveToStorage() {
      if (import.meta.client) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ notes: this.notes }))
        } catch (error) {
          console.error('Error saving to localStorage:', error)
        }
      }
    },

    // Создание новой заметки
    createNote(title: string = 'Новая заметка') {
      const now = Date.now()
      const newNote: Note = {
        id: uuidv4(),
        title,
        todos: [],
        createdAt: now,
        updatedAt: now
      }

      this.notes.unshift(newNote)
      this.saveToStorage()
      return newNote
    },

    // Создание новой заметки с данными
    createNoteWithData(title: string, todos: TodoItem[]) {
      const now = Date.now()
      const newNote: Note = {
        id: uuidv4(),
        title: title.trim(),
        todos: todos.map((todo) => ({ ...todo })),
        createdAt: now,
        updatedAt: now
      }

      this.notes.unshift(newNote)
      this.saveToStorage()
      return newNote
    },

    // Удаление заметки
    deleteNote(id: string) {
      const index = this.notes.findIndex((note) => note.id === id)
      if (index !== -1) {
        this.notes.splice(index, 1)
        this.editHistory.delete(id)
        this.saveToStorage()
        return true
      }
      return false
    },

    // Начало редактирования - инициализация истории
    startEditing(noteId: string) {
      const note = this.getNoteById(noteId)
      if (note && !this.editHistory.has(noteId)) {
        // Convert reactive proxy to plain object before cloning
        const plainNote = JSON.parse(JSON.stringify(note))
        this.editHistory.set(noteId, {
          past: [],
          present: plainNote,
          future: []
        })
      }
    },

    // Начало редактирования временной заметки (для новых заметок)
    startEditingTemp(note: Note) {
      if (!this.editHistory.has(note.id)) {
        this.editHistory.set(note.id, {
          past: [],
          present: JSON.parse(JSON.stringify(note)),
          future: []
        })
      }
    },

    // Сохранение состояния для undo/redo
    saveEditState(noteId: string, newState: Note) {
      const history = this.editHistory.get(noteId)
      if (history) {
        history.past.push(JSON.parse(JSON.stringify(history.present)))
        history.present = JSON.parse(JSON.stringify(newState))
        history.future = []
      }
    },

    // Отмена изменения (Undo)
    undo(noteId: string) {
      const history = this.editHistory.get(noteId)
      if (history && history.past.length > 0) {
        const previous = history.past.pop()!
        history.future.unshift(JSON.parse(JSON.stringify(history.present)))
        history.present = previous
        return JSON.parse(JSON.stringify(previous))
      }
      return null
    },

    // Повтор отмененного изменения (Redo)
    redo(noteId: string) {
      const history = this.editHistory.get(noteId)
      if (history && history.future.length > 0) {
        const next = history.future.shift()!
        history.past.push(JSON.parse(JSON.stringify(history.present)))
        history.present = next
        return JSON.parse(JSON.stringify(next))
      }
      return null
    },

    // Обновление заметки
    updateNote(id: string, updates: Partial<Omit<Note, 'id'>>) {
      const index = this.notes.findIndex((note) => note.id === id)
      if (index !== -1) {
        const currentNote = this.notes[index]
        if (currentNote) {
          this.notes[index] = {
            id: currentNote.id,
            title: updates.title ?? currentNote.title,
            todos: updates.todos ?? currentNote.todos,
            createdAt: updates.createdAt ?? currentNote.createdAt,
            updatedAt: Date.now()
          }
          this.saveToStorage()
          return true
        }
      }
      return false
    },

    // Сохранение редактируемой заметки
    saveEditedNote(noteId: string) {
      const history = this.editHistory.get(noteId)
      if (history) {
        this.updateNote(noteId, history.present)
        this.editHistory.delete(noteId)
        return true
      }
      return false
    },

    // Отмена редактирования
    cancelEditing(noteId: string) {
      this.editHistory.delete(noteId)
    },

    // Получение текущего состояния редактируемой заметки
    getEditingNote(noteId: string): Note | null {
      const history = this.editHistory.get(noteId)
      return history ? JSON.parse(JSON.stringify(history.present)) : null
    },

    // Добавление задачи в список
    addTodo(noteId: string, text: string) {
      const history = this.editHistory.get(noteId)
      if (history) {
        const newTodo: TodoItem = {
          id: uuidv4(),
          text,
          completed: false
        }

        const newState = {
          ...history.present,
          todos: [...history.present.todos, newTodo]
        }

        this.saveEditState(noteId, newState)
        return newTodo
      }
      return null
    },

    // Удаление задачи из списка
    deleteTodo(noteId: string, todoId: string) {
      const history = this.editHistory.get(noteId)
      if (history) {
        const newState = {
          ...history.present,
          todos: history.present.todos.filter((todo) => todo.id !== todoId)
        }

        this.saveEditState(noteId, newState)
        return true
      }
      return false
    },

    // Обновление задачи в списке
    updateTodo(noteId: string, todoId: string, updates: Partial<TodoItem>) {
      const history = this.editHistory.get(noteId)
      if (history) {
        const newState = {
          ...history.present,
          todos: history.present.todos.map((todo) =>
            todo.id === todoId ? { ...todo, ...updates } : todo
          )
        }

        this.saveEditState(noteId, newState)
        return true
      }
      return false
    },

    // Обновление заголовка
    updateTitle(noteId: string, title: string) {
      const history = this.editHistory.get(noteId)
      if (history) {
        const newState = {
          ...history.present,
          title
        }

        this.saveEditState(noteId, newState)
        return true
      }
      return false
    }
  }
})
