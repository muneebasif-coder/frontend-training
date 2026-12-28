import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { authApi } from './authApi.js'

export const pageSize = 10

export const fetchInspections = createAsyncThunk(
  'inspections/fetchInspections',
  async ({ page, sort, order, status }, { signal }) => {
    const params = {
      limit: pageSize,
      skip: (page - 1) * pageSize,
      select: 'firstName,age,role',
    }
    if (sort) {
      params.sortBy = sort
      params.order = order === 'descend' ? 'desc' : 'asc'
    }
    if (status) {
      params.key = 'role'
      params.value = status
    }

    const res = await authApi.get(status ? '/users/filter' : '/users', { params, signal })
    return { items: res.data.users, total: res.data.total }
  },
)

const inspectionsSlice = createSlice({
  name: 'inspections',
  initialState: { items: [], total: 0, status: 'loading' },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchInspections.pending, state => {
        state.status = 'loading'
      })
      .addCase(fetchInspections.fulfilled, (state, action) => {
        state.status = 'ready'
        state.items = action.payload.items
        state.total = action.payload.total
      })
      .addCase(fetchInspections.rejected, (state, action) => {
        if (!action.meta.aborted) state.status = 'error'
      })
  },
})

export default inspectionsSlice.reducer
