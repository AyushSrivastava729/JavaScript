document.querySelector(".box")

document.querySelector(".box").innerHTML

document.querySelector(".box").innerText

// to change the inner HTML
document.querySelector(".box").innerHTML = "Hey I am Ayush"

// to get all attributes
document.querySelector(".box").attributes

// to remove the attributes
document.querySelector(".box").removeAttribute("style")

document.querySelector(".box").hasAttribute("style")

document.querySelector(".box").getAttribute("style")

document.querySelector(".box").setAttribute("style", "display:inline")


document.querySelector(".container").innerHTML

document.querySelector(".container").innerText

document.querySelector(".container").outerHTML

document.querySelector(".container").tagName

document.querySelector(".container").nodeName

document.querySelector(".container").textContent

// to add hidden attribute in the container
document.querySelector(".container").hidden = true

// to temporary change any website
document.designMode = "on"

// to get an data Attribute
document.querySelector(".box").dataset

// created new element
let div = document.createElement("div");
div.innerHTML = "I have been inserted <b>by Ayush</b>"
div.setAttribute("class", "created");
document.querySelector(".container").append(div);

document.querySelector(".container").before(div);

document.querySelector(".container").after(div);

document.querySelector(".container").prepend(div);

document.querySelector(".container").replaceWith(div);

let cont = document.querySelector(".container")
cont.insertAdjacentHTML("afterbegin", "<b> I am under the water.Please help me here too much raining.... iuuuuooooo </b>")

cont.insertAdjacentHTML("afterend", "<b> I am under the water.Please help me here too much raining.... iuuuuooooo </b>")

cont.insertAdjacentHTML("beforebegin", "<b> I am under the water.Please help me here too much raining.... iuuuuooooo </b>")

cont.insertAdjacentHTML("beforeend", "<b> I am under the water.Please help me here too much raining.... iuuuuooooo </b>")

document.querySelector(".box").remove()

document.querySelector(".container").classList

document.querySelector(".container").classList.add("Ayush")

document.querySelector(".container").classList.remove("Ayush")

document.querySelector(".container").classList.remove("red")

document.querySelector(".container").classList.add("red")

// if there is a class present,then class will be removed 
// or if the class is absent then it will add the class
document.querySelector(".container").classList.toggle("red")

document.querySelector(".container").className
