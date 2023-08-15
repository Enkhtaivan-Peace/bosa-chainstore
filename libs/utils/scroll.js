export const goTop = () => {
    window.scroll({ top: 0, left: 0, behavior: "smooth" });
};

export const scrollInto = (top = 0 ) => {
    const el = window 
    el.scrollTo({
        top,
        left: 0,
        behavior: 'smooth' 
    })
  }