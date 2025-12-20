import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const BASE_URL = "http://localhost:3000" 

export const deleteNoteAsync = createAsyncThunk(
  "notes/deleteNoteAsync",
  async (noteId, { rejectWithValue }) => {
    try {
      const res = await fetch(`${BASE_URL}/notes/${noteId}`, {
        method: "DELETE",
      })

      
      if (!res.ok) {
        const text = await res.text().catch(() => "")
        return rejectWithValue(text || `Delete failed with status ${res.status}`)
      }

      
      return noteId
    } catch (err) {
      return rejectWithValue(err?.message || "Network error")
    }
  }
)

const initialState = {
  notes: [],
  status: "idle",      
  error: null
}

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    
    setNotes: (state, action) => {
      state.notes = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(deleteNoteAsync.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(deleteNoteAsync.fulfilled, (state, action) => {
        state.status = "succeeded"
        const deletedId = action.payload
        state.notes = state.notes.filter((n) => n.id !== deletedId)
      })
      .addCase(deleteNoteAsync.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload || "Delete failed"
      })
  },
})

export const { setNotes } = notesSlice.actions
export default notesSlice.reducer
