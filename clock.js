
const hour = document.getElementById("hour")
const minute = document.getElementById("minute")
const second = document.getElementById("second")


setInterval(() => {
    const date = new Date()
    // console.log(date)
    const newhour = date.getHours()
    const newminute = date.getMinutes()
    const newsecond = date.getSeconds()



    if(newsecond < 10){
        second.innerText = `0${newsecond}`
        // minute.innerText = `0${newminute}`

    }
    else{
        second.innerText = newsecond
        // minute.innerText = newminute

    }
    if(newhour > 12){
        hour.innerText = `0${newhour-12}`
    }
    else{
        hour.innerText = newhour
    }
    if(newminute < 10){
        minute.innerText = `0${newminute}`
    }
    else{
        minute.innerText = newminute

    }

})