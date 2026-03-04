import {createSlice} from "@reduxjs/toolkit"


const userSlice= createSlice({
    name:"user",
    initialState:{
        currentuser:null,
        isAuth:null
    },
    reducers:{
        setuser(state,action){
            state.currentuser=action.payload,
            state.isAuth=action.payload

        },
        logout(state){
             state.currentuser=null,
            state.isAuth=null
        }

    }
})

export const {setuser,logout}=userSlice.actions
export default userSlice.reducer 