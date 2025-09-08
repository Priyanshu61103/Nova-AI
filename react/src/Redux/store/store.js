import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../slice/slice'
import counterReducer2 from '../slice/slice2'
import  counterReducer3 from '../slice/slice3'
import  counterReducer4 from '../slice/slice4'
export const store = configureStore({
  reducer: {
    tab: counterReducer,
    prompt:counterReducer2,
    tablocate:counterReducer3,
    enlarged:counterReducer4
  },
})