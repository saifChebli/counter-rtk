import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'


export const store = configureStore({
    reducer : {
        counter : counterReducer, // we can add more than one Slice
    }
})



// configureStore replaces createStore 

// Middleware & devtools already included