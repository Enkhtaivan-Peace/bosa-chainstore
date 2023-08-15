/**
 * @createdBy Phill Anderson 2022/02/27
 */
import { useEffect, useState } from "react";
import { debounce } from "libs/utils/timer";
import { useGlobalCtx } from "../global/useGlobalCtx";


function useWindow() {
  const [browserWindow, setBrowserWindow] = useState({
    innerWidth: null,
    innerHeight: null,
    scrollHeight:null,
    scrollY: null,
  });

  function handleWindowResize(element) {

    console.log('ajillaj bnuu ')
    setBrowserWindow((prev) => ({
      ...prev,
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      scrollHeight: element.scrollHeight,
      scrollY: window.scrollY
    }));
  }

  useEffect(() => {
    const body = document.getElementById('body')
    handleWindowResize(body);
    const debouncedHandleWindowSize = debounce(() => handleWindowResize(body), 500);
    window.addEventListener("resize", debouncedHandleWindowSize);
    body.addEventListener("scroll", debouncedHandleWindowSize)
    return () => {
      window.removeEventListener("resize", debouncedHandleWindowSize);
      window.removeEventListener("scroll", debouncedHandleWindowSize);
    };
  }, []);

  return { browserWindow };
}

export default useWindow;


export function useScrollY() {
  const { setGlobalItems, globalItems , dispatchGlobalItems } = useGlobalCtx()
  const { windowObj } = globalItems
  const handleScroll = () => {
    setGlobalItems(prev => ({
      ...prev,
      windowObj: { ...prev.windowObj, scrollY: window.scrollY }
    }))
  };
  useEffect(() => {
    const debounced = debounce(() => handleScroll(), 500)
    window.addEventListener('scroll', debounced);
    return () => {
      window.removeEventListener('scroll', debounced);
    };
  }, []);
  return { windowObj }
}