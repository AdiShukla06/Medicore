import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ViewMode } from '@/types'

interface PatientsState {
  viewMode: ViewMode
  searchQuery: string
}

const initialState: PatientsState = {
  viewMode: 'list',
  searchQuery: '',
}

const patientsSlice = createSlice({
  name: 'patients',
  initialState,
  reducers: {
    setViewMode(state, action: PayloadAction<ViewMode>) {
      state.viewMode = action.payload
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    },
  },
})

export const { setViewMode, setSearchQuery } = patientsSlice.actions
export default patientsSlice.reducer
