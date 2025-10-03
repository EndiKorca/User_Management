import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from './index'

export type Address = { street: string; suite: string; city: string; zipcode: string }
export type User = {
  id: number
  name: string
  email: string
  phone?: string
  website?: string
  address?: Address
  company?: string
  local?: boolean
}

export type SortKey = 'name' | 'email' | 'company' | 'none'
export type SortOrder = 'asc' | 'desc'

type UsersState = {
  items: User[]
  loaded: boolean
  sortKey: SortKey
  sortOrder: SortOrder
  search: string
}

const initialState: UsersState = {
  items: [],
  loaded: false,
  sortKey: 'none',
  sortOrder: 'asc',
  search: '',
}

function compareStr(a: string, b: string) {
  return a.localeCompare(b, undefined, { sensitivity: 'base' })
}

function getComparator(key: SortKey, order: SortOrder) {
  return (a: User, b: User) => {
    if (key === 'none') return 0
    const av = (a[key] ?? '').toString()
    const bv = (b[key] ?? '').toString()
    const res = compareStr(av, bv)
    return order === 'asc' ? res : -res
  }
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action: PayloadAction<User[]>) {
      state.items = action.payload
      state.loaded = true
    },
    addUser(state, action: PayloadAction<Omit<User, 'id'> & { id?: number }>) {
      const id = action.payload.id ?? -Date.now()
      const user: User = { ...action.payload, id, local: true }
      state.items.unshift(user)
    },
    updateUser(state, action: PayloadAction<{ id: number; changes: Partial<User> }>) {
      const idx = state.items.findIndex((u) => u.id === action.payload.id)
      if (idx !== -1) state.items[idx] = { ...state.items[idx], ...action.payload.changes }
    },
    deleteUser(state, action: PayloadAction<number>) {
      state.items = state.items.filter((u) => u.id !== action.payload)
    },
    setSort(state, action: PayloadAction<{ key: SortKey; order: SortOrder }>) {
      state.sortKey = action.payload.key
      state.sortOrder = action.payload.order
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
  },
})

export const { setUsers, addUser, updateUser, deleteUser, setSort, setSearch } = usersSlice.actions

export default usersSlice.reducer

export const selectUsersFilteredSorted = (state: RootState) => {
  const { items, sortKey, sortOrder, search } = state.users
  const q = search.trim().toLowerCase()
  const filtered = q
    ? items.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    : items.slice()
  if (sortKey !== 'none') filtered.sort(getComparator(sortKey, sortOrder))
  return filtered
}

export const selectUserById = (id: number) => (state: RootState) =>
  state.users.items.find((u) => u.id === id)
