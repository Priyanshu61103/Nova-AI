import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: false,
}

export const counterSlice4 = createSlice({
  name: 'enlarged',
  initialState,
  reducers: {
      toggleSideBar : (state,ans)=>{
         if(state.value == true){
            state.value = false;
         }
         else{
            state.value = true;
         }
      }
  },
})

// Action creators are generated for each case reducer function
export const { toggleSideBar } = counterSlice4.actions

export default counterSlice4.reducer