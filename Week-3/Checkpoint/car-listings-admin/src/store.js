import { configureStore } from '@reduxjs/toolkit'
import carsReducer from './carsSlice.js'
import inspectionsReducer from './inspectionsSlice.js'

export const store = configureStore({
  reducer: { cars: carsReducer, inspections: inspectionsReducer },
})
