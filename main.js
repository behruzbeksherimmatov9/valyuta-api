let  usd = document.getElementById('usd')
let  uzs = document.getElementById('uzs')
let card = document.querySelector('.card')
let icon = document.getElementById('icon')
 let request = new XMLHttpRequest()
 
 icon.addEventListener('click',()=>{
    let val = usd.value
    usd.value = uzs.value
    uzs.value = val
 })

 usd.addEventListener('input',()=>{
     if(request.readyState == 4){
         let data = JSON.parse(request.responseText)
         let kurs = data[0].Rate

         let val  = usd.value
         let natija = val * kurs
        uzs.value = natija
     
      
} })
        uzs.addEventListener('input',()=>{
            if(request.readyState == 4){
                         let data = JSON.parse(request.responseText)
                         let kurs = data[0].Rate
                
                         let val  = uzs.value
                         let natija = val / kurs
                        usd.value = natija
                       
        }})
    

 request.open('GET','https://cbu.uz/uz/arkhiv-kursov-valyut/json/')
 request.send()