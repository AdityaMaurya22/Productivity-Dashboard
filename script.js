let allElem = document.querySelectorAll(".elem")
let allFullElem = document.querySelectorAll(".fullElem")
let allFullElemBackBtn = document.querySelectorAll(".fullElem .back")
let apikey = "ce5633e0e6e346ec9e454633260503"

allElem.forEach((elem) => {
    elem.addEventListener("click", () => {
        allFullElem[elem.id].style.display = "block"
    })
})

allFullElemBackBtn.forEach((elem) => {
    elem.addEventListener("click", () => {
        allFullElem[elem.id].style.display = "none"
    })
})



function todo() {
    let form = document.querySelector(".todoform form")
    let taskInput = document.querySelector("#todoinput")
    let taskTextArea = document.querySelector("#todotextarea")
    let taskImpCheckbox = document.querySelector("#check")

    let task = []

    if (localStorage.getItem("task")) {
        task = JSON.parse(localStorage.getItem("task"))
    } else {
        console.log("No task found")
    }

    function renderTasks() {
        localStorage.setItem("task", JSON.stringify(task))
        let taskList = document.querySelector(".todolist")

        let sum = ""

        task.forEach((elem, idx) => {
            sum += `<div class="task">
                        <h2>${elem.title}<span class=${elem.imp}>imp</span></h2>
                        <button id=${idx}>Mark as Completed</button>
                    </div>`
        })

        taskList.innerHTML = sum

        let deletetodo = document.querySelectorAll(".todolist .task button")

        deletetodo.forEach((btn) => {
            btn.addEventListener("click", () => {
                task.splice(btn.id, 1)
                renderTasks()
            })
        })
    }

    renderTasks()

    form.addEventListener("submit", (e) => {
        e.preventDefault()
        task.push({ title: taskInput.value, description: taskTextArea.value, imp: taskImpCheckbox.checked })
        renderTasks()
        taskInput.value = ""
        taskTextArea.value = ""
        taskImpCheckbox.checked = false
    })
}

todo()

function dailyPlanner() {
    let dailyContainer = document.querySelector(".daily-container")
    let dailyPlannerData = JSON.parse(localStorage.getItem('dailyPlannerData')) || {}
    let hours = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`)
    let wholeday = ""
    hours.forEach((elem, idx) => {
        let savedData = dailyPlannerData[idx] || ""
        wholeday += `<div class="daily-planner-time">
                    <p>${elem}</p>
                    <input id=${idx} type="text" placeholder="Enter Task..." value=${savedData}>
                </div>`
    })

    dailyContainer.innerHTML = wholeday

    let dailyPlannerInput = document.querySelectorAll(".daily-planner-time input")

    dailyPlannerInput.forEach((elem) => {
        elem.addEventListener("input", () => {
            dailyPlannerData[elem.id] = elem.value
            localStorage.setItem("dailyPlannerData", JSON.stringify(dailyPlannerData))
        })
    })

}

dailyPlanner()

function motivation() {
    let quoteText = document.querySelector(".motivation-box .motivation2")
    let author = document.querySelector(".motivation-box .motivation3")

    async function fetchQuote() {
        let response = await fetch("https://api.quotable.io/random")

        let data = await response.json()
        quoteText.textContent = data.content
        author.textContent = `- ${data.author}`
    }

    fetchQuote()
}

motivation()

function promodoro() {
    let totalSeconds = 25 * 60

    let timer = document.querySelector(".pomo-timer h1")
    let startBtn = document.querySelector(".start-btn")
    let pauseBtn = document.querySelector(".pause-btn")
    let resetBtn = document.querySelector(".reset-btn")
    let session = document.querySelector(".session")
    let timerInterval = null
    var isWorkSession = true

    function updateTimer() {
        let min = Math.floor(totalSeconds / 60)
        let sec = totalSeconds % 60

        timer.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
    }

    function startTimer() {
        clearInterval(timerInterval)

        if (isWorkSession) {

            timerInterval = setInterval(function () {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = false
                    clearInterval(timerInterval)
                    timer.innerHTML = '05:00'
                    session.innerHTML = 'Take a Break'
                    session.style.backgroundColor = 'var(--blue)'
                    totalSeconds = 5 * 60
                }
            }, 1000)
        } else {


            timerInterval = setInterval(function () {
                if (totalSeconds > 0) {
                    totalSeconds--
                    updateTimer()
                } else {
                    isWorkSession = true
                    clearInterval(timerInterval)
                    timer.innerHTML = '25:00'
                    session.innerHTML = 'Work Session'
                    session.style.backgroundColor = 'var(--green)'
                    totalSeconds = 25 * 60
                }
            }, 1000)
        }
    }

    function pauseTimer() {
        clearInterval(timerInterval)
    }

    function resetTimer() {
        totalSeconds = 25 * 60
        clearInterval(timerInterval)
        updateTimer()
    }

    startBtn.addEventListener("click", startTimer)
    pauseBtn.addEventListener("click", pauseTimer)
    resetBtn.addEventListener("click", resetTimer)
}

promodoro()

function weather() {
    let city = "Mumbai"
    let temperature = document.querySelector(".header2 .temp")
    let humidity = document.querySelector(".header2 .humidity")
    let perception = document.querySelector(".header2 .perception")
    let wind = document.querySelector(".header2 .wind")
    let cityInput = document.querySelector(".header1 .city")
    let date = document.querySelector(".header1 .date")
    let day = document.querySelector(".header1 .day")
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    async function weatherApiCall() {
        let response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`)
        let data = await response.json()
        console.log(data)
        temperature.textContent = `${data.current.temp_c}°C`
        humidity.textContent = `Humidity: ${data.current.humidity}%`
        perception.textContent = `Perception: ${data.current.feelslike_c}°C`
        wind.textContent = `Wind: ${data.current.wind_kph} km/h`
        cityInput.textContent = `${data.location.name}, ${data.location.region}`
    }
    weatherApiCall()

    let now = new Date()
    let dayName = days[now.getDay()]
    date.textContent = `${now.toLocaleDateString()}`
    day.textContent = `${dayName}, ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`

}

weather()

let themeBtn = document.querySelector(".allElem nav button")
let root = document.documentElement

let flag = 1
themeBtn.addEventListener("click", () => {
    if (flag === 0) {
        root.style.setProperty('--pri', '#696FC7')
        root.style.setProperty('--sec', '#A7AAE1')
        root.style.setProperty('--ter1', '#F5D3C4')
        root.style.setProperty('--ter2', '#F2AEBB')
        flag = 1
    } else if (flag === 1) {
        root.style.setProperty('--pri', '#81A6C6')
        root.style.setProperty('--sec', '#AACDDC')
        root.style.setProperty('--ter1', '#F3E3D0')
        root.style.setProperty('--ter2', '#D2C4B4')
        flag = 2
    } else if (flag === 2) {
        root.style.setProperty('--pri', '#1E201E')
        root.style.setProperty('--sec', '#3C3D37')
        root.style.setProperty('--ter1', '#697565')
        root.style.setProperty('--ter2', '#ECDFCC')
        flag = 3
    } else if (flag === 3) {
        root.style.setProperty('--pri', '#005461')
        root.style.setProperty('--sec', '#0C7779')
        root.style.setProperty('--ter1', '#29afa4')
        root.style.setProperty('--ter2', '#3BC1A8')
        flag = 0
    }
})


function goalTracker() {
    let goalInput = document.querySelector("#goalinput")
    let goalForm = document.querySelector(".goalForm form")
    let goalList = document.querySelector(".goalList")
    let goals = JSON.parse(localStorage.getItem("goals")) || []

    if (localStorage.getItem("goals")) {
        goals = JSON.parse(localStorage.getItem("goals"))
    } else {
        console.log("No goals found")
    }

    function renderGoals() {
        localStorage.setItem("goals", JSON.stringify(goals))
        let goalItems = ""
        goals.forEach((elem, idx) => {
            goalItems += `<div class="goal">
                            <h2>${elem}</h2>
                            <button id=${idx}>Goal Completed</button>
                        </div>`
        })
        goalList.innerHTML = goalItems

        let deleteBtns = document.querySelectorAll(".goalList .goal button")
        deleteBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                let idx = parseInt(btn.id)
                goals.splice(idx, 1)
                renderGoals()
            })
        })
    }

    renderGoals()

    goalForm.addEventListener("submit", (e) => {
        e.preventDefault()  
        if (goalInput.value.trim() !== "") {
            goals.push(goalInput.value.trim())
            renderGoals()
            goalInput.value = ""
        }
    })
}

goalTracker()



