import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: "",
}

export const counterSlice2 = createSlice({
  name: 'prompt',
  initialState,
  reducers: {
      setPrompt: (state,newAns)=>{
         state.value=newAns;
      }
  },
})

// Action creators are generated for each case reducer function
export const { setPrompt } = counterSlice2.actions

export default counterSlice2.reducer