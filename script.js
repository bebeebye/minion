let banan = 0
const counter = document.getElementById("counter")
let upgrade = 1

function Minion() {
    banan += upgrade
    counter.textContent = banan

}

function Up() {
    if (banan >= 20) {
        upgrade++
        banan -= 20
        counter.textContent = banan
    }
    else {
        alert("Не хватает")

    }
}
function greet(name) {
    alert("Привет" + name)
}
greet("Аида")

function cat (name){
    alert ("y меня" + name)
}
cat("крутая кошка")
cat("белая кошка")
cat("серая кошка")