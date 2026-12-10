let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    if(count > 0) {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
    }

    else {
    saveEl.textContent = "Nothing to save"

    setTimeout(function() {
        reset()
    }, 2000)
}
}

function reset() {
    countEl.textContent = 0
    count = 0
    saveEl.textContent = "Previous entries: "
}

