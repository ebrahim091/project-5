

let links = Array.from(document.querySelectorAll(".links a"));

links.forEach(function(item)
{
    item.addEventListener("click",function(e)
    {

        let h = document.querySelector(item.getAttribute("data-ebrahim"))

        e.preventDefault();

       h.scrollIntoView(
           {
               behavior:"smooth",
               block:"start"
           }
       )


    })
})



/************************************************/
