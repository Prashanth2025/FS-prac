import { configureStore } from "@reduxjs/toolkit";

import userSlice from "./slice"


 let store =configureStore({
    reducer:{
        user:userSlice,
    }
})

export default store