const scroll = new LocomotiveScroll({
    el: document.querySelector('#website'),
    smooth: true
});

function firstpageanimation(){
    var tl = gsap.timeline();

    tl.from(".nav" , {
        y: '-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut,
    })
      .to(".boundingelem" , {
        y: 0,
        ease: Expo.easeInOut,
        duration: 2,
        delay: -1,
        stagger: .2,
      })
      .from("#herofooter" , {
        y: '-10',
        opacity: 0,
        duration: 1.5,
        delay: -1,
        ease: Expo.easeInOut,
      })
    
}

function mouseover(){
    window.addEventListener("mousemove" , function(details){
    document.querySelector("#minicircle").style.transform = `translate(${details.clientX}px , ${details.clientY}px)`
    })

}

mouseover();
firstpageanimation();

document.querySelectorAll(".elem" ).forEach(function(elem){
    var rotate = 0;
    var diff = 0;

    elem.addEventListener("mouseleave" , function(details){
        gsap.to(elem.querySelector("img"), {
          opacity: 0,
          ease: Power1,
        })
      })

    elem.addEventListener("mousemove" , function(details){
      let difference =  details.clientY - elem.getBoundingClientRect().top;
      diffrot = details.clientX - rotate ;
      rotate =  details.clientX;

    gsap.to(elem.querySelector("img") , {
        opacity: 1,
        ease: Power1,
        top: difference,
        left: details.clientX,
        rotate: gsap.utils.clamp(-20, 20, diffrot ),
    }) 
    });
})

