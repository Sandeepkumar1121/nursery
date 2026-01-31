import {createSlice} from "@reduxjs/toolkit"
// import LogIn from "../components/pages/LogIn"
// import exp from "constants";

const authSlice = createSlice({
    name: 'auth',
    initialState: {isLoggedIn: false, role:"user"},
    reducers: {
        login(state){
            state.isLoggedIn = true;
        },
        logout(state){
            state.isLoggedIn = false;
        },
        changeRole(state, action){
            const role = action.payload;
            state.role = role;
        },
    }
});

export const authActions = authSlice.actions;
export default authSlice.reducer;