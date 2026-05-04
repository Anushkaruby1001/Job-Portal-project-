import { combineReducers, configureStore } from "@reduxjs/toolkit";
import  authReducer  from "./authSlice";
import jobReducer from "./jobSlice";
import applicationReducer from "./applicationSlice";
import{
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage';
import companyReducer from "./companySlice";


const persistConfig = {
    key : 'root',
    version : 1,
    storage,
}

const rootReducer = combineReducers({
    auth:authReducer,
    job:jobReducer,
    company:companyReducer,
    application:applicationReducer

});

const persistedReducer = persistReducer(persistConfig, rootReducer)


const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck:{
                ignoredActions:[FLUSH,REHYDRATE,PAUSE,PERSIST,PURGE,REGISTER],
            },
        }),
        
});
export default store;