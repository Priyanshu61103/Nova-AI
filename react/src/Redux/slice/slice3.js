import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: [],
}

export const counterSlice3 = createSlice({
  name: 'tablocate',
  initialState,
  reducers: {
      update2:(state,location)=>{
           (state.value).push(location);
      }
  },
})

// Action creators are generated for each case reducer function
export const { update2 } = counterSlice3.actions

export default counterSlice3.reducer