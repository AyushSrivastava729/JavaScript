console.log("Ayush")

let boxes = document.getElementsByClassName("box")
console.log(boxes)

boxes[2].style.backgroundColor = "red"

document.getElementById("bluebox").style.backgroundColor = "blue"

// inline CSS using JavaScript but it will only work for first matched selector
document.querySelector(".box").style.backgroundColor = "yellow"

// returns HTML collection(Node List) and HTML collection does not have .style
console.log(document.querySelectorAll(".box"))

document.querySelectorAll(".box").forEach(e => {
    e.style.backgroundColor = "green"
})

e = document.getElementsByTagName("div")

e[4].matches("#bluebox")

e[5].closest("#bluebox")

document.querySelector(".container").containes(e[2])

document.querySelector(".container").contains(e[0])

document.querySelector(".container").contains(document.querySelector("body"))

document.querySelector("body").contains(document.querySelector(".container"))