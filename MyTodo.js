

window.onload = ()=>{
    document.getElementById("todoForm").addEventListener("submit", (event)=>{
        event.preventDefault()
        let todoTitle = document.getElementById("todoTitle").value
        let todoDesciption = document.getElementById("todoDesciption").value
        if(todoTitle.length === 0 && todoDesciption.length === 0){
            alert("The Todo Title or description cannot be empty")
        }
        else{
            localStorage.setItem(todoTitle,todoDesciption)
            console.log("Parimesh is on fire")

        }
        upadateWidow()
    })

    
    let localStore = localStorage
    for (let i = 0; i < localStore.length; i++) {
        let key = localStore.key(i)
        let value = localStore.getItem(key)
        console.log(`${key}: ${value}`)
        let createdElem = `  <div class="empty-div bg-dark p-5 my-3" style="border-radius: 15px;">
        <h5 class="text-light" id="title">${key}</h5>
        <p class="text-light" id="description">${value}</p>
        <button type="button" class="btn btn-danger todoDelete">Delete</button>
        
        </div>`
        document.getElementById("todoDisplay").innerHTML += createdElem
        updateWindow()
    }

    let todoDel = Array.from(document.getElementsByClassName("todoDelete"))
    for(let del of todoDel){
        del.addEventListener("click",()=>{
            let todoData = del.parentElement.querySelector("h5").innerHTML
            localStorage.removeItem(todoData)
            del.parentElement.remove()
        })
        updateWindow()
    }

    document.getElementById("deleteAllTodo").addEventListener("click",()=>{
        let confirmDel = confirm("Are You Sure You Want To Delete all To-dos")
        confirmDel ? localStorage.clear() : console.log("Please Try Again")
        
    })
}
const getDays = ()=>{
    let days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const monthsOfYear = [ 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December' ];
    let now = new Date()
    return `${now.getDate()}-${monthsOfYear[now.getMonth()]}-${now.getFullYear()}-${days[now.getDay()]}`
}
document.getElementById("date").innerHTML = getDays()
setInterval(()=>{
let date = new Date()
const amPM = ()=>{
    return date.getHours() < 12 ? "AM" : "PM"
}
let time = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}\n${amPM()}`
console.log(time)
    document.getElementById("time").innerHTML = time

},1000)