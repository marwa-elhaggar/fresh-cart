"use client"

import { Provider } from "react-redux";
import { appStore, createStore, preloadedState } from "@/store/store";
import { ReactNode, useRef } from "react";
    

type providerProps={
    children : ReactNode,
    preloadedState:preloadedState
}


export default function Providers({children,preloadedState}: providerProps) {
    const storeRef = useRef< appStore | null>(null);


    if(storeRef.current === null){
        storeRef.current = createStore(preloadedState);
        console.log("ay hagaa")
    }


    
    return (
        <Provider store={storeRef.current!}>
            {children}
        </Provider>
    )
}
