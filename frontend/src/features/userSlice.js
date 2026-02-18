import { createSlice } from '@reduxjs/toolkit'

const slice = createSlice({
  name: 'user',
  initialState: { studentId: null, name: null },
  reducers: {
    setStudent(state, action) {
      state.studentId = action.payload.studentId
      state.name = action.payload.name
    },
  },
})

export const { setStudent } = slice.actions
export default slice.reducer
