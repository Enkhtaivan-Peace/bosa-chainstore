'use client'

import { useEffect, useMemo, useState } from "react"
import { useGlobalCtx } from "../global/useGlobalCtx";

function useStoreRef(ref, options) {
   
    const { setGlobalItems } = useGlobalCtx()

    useEffect(() => {
        if( options.globalName ) {
            setGlobalItems(prev => ({
                ...prev,
                refs: {
                    ...prev.refs,
                    [options.globalName]: ref.current    
                } 
            }))
        }
    },[])
    return {

    }
}

export function useOrganizedRefs() {
     const { globalItems } = useGlobalCtx()
    
     const organizedRefs = useMemo(() => {
        [
            globalItems.refs?.navRef,
            globalItems.refs?.headerRef,
            globalItems.refs?.introRef,
            globalItems.refs?.postsRef,
            globalItems.refs?.subStoresRef,
         ]
     },[globalItems.refs])

    return organizedRefs
}



export default useStoreRef