const scrollTop = () => {
    const btn = document.querySelector('#scrollToTopButton')

    btn.addEventListener('click', (event)=>{
        event.preventDefault()
    
        // window.scrollTo({
        //     top: 0,
        //     behavior: "smooth"
        // })
    
        seamless.scrollIntoView(document.querySelector(".header"), {
            behavior: "smooth",
            block: "center",
            inline: "center",
        });
    })
}

scrollTop()