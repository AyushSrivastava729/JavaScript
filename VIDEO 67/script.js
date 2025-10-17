console.log("Hello World")
alert("Hello World")

document.body

document.body.childNodes

document.body.childNodes[0]

document.body.childNodes[1]

document.body.childNodes[1].childNodes

let cont = document.body.childNodes[1]

cont.firstChild

cont.lastChild

cont.firstElementChild // it will ignore text node it will return only element node

cont.lastElementChild

cont.lastElementChild.style.backgroundcolor = "red";

cont.lastElementChild.parentElement

document.body.firstElementChild

document.body.firstElementChild.childNodes

document.body.firstElementChild.children // for only element node

document.body.firstElementChild.children[0]

document.body.firstElementChild.children[1]

document.body.firstElementChild.children[3]

document.body.firstElementChild.children[3].nextElementSibling

document.body.firstElementChild.children[3].previousElementSibling

document.body.firstElementChild.children[3].previousSibling // text node will also appear

document.body.firstElementChild.children[3].parentElement

document.body.children

document.body.children[0]

document.body.children[1]

document.body.children[1].rows
