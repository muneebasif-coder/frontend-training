import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { api, toCars } from './api.js'

export const fetchCars = createAsyncThunk(
  'cars/fetchCars',
  async () => {
    const res = await api.get('/cars/')
    return toCars(res.data)
  },
  { condition: (_, { getState }) => getState().cars.status === 'idle' },
)

const carsSlice = createSlice({
  name: 'cars',
  initialState: {
    items: [],
    status: 'idle',
    filters: { search: '', make: '', sort: '' },
    page: 1,
  },
  reducers: {
    setFilter(state, action) {
      state.filters[action.payload.name] = action.payload.value
      state.page = 1
    },
    setPage(state, action) {
      state.page = action.payload
    },
    carSaved(state, action) {
      const index = state.items.findIndex(car => car.id === action.payload.id)
      if (index === -1) state.items.push(action.payload)
      else state.items[index] = action.payload
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCars.pending, state => {
        state.status = 'loading'
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.status = 'ready'
        state.items = action.payload
      })
      .addCase(fetchCars.rejected, state => {
        state.status = 'error'
      })
  },
})

export const { setFilter, setPage, carSaved } = carsSlice.actions
export default carsSlice.reducer
