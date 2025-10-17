// async function getData() {
//     // simulate getting data from the server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 3500);
//     })
// }

// settle means resolve or reject
// resolve means promise has settled successfully
// reject means promise has not settled successfully

async function getData() {
    // simulate getting data from the server
    //let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')  // promise for data fetch
    let x = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    let data = await x.json() // promise for data pass
    // console.log(data)
    return data
}

async function main() {
    console.log("Loading modules")

    console.log("Do Something else")

    console.log("Load data")

    let data = await getData()  // waiting for asynchronous function to complete

    console.log(data)

    console.log("process data")

    console.log("task 2")
}
main()

// to control asynchronous nature of javascript we use this method,
// but instead of this method we use async and await method in Javascript
// async function are those functions that run in the background.

/*let data = getData()
data.then((v) => {

    console.log(data)

    console.log("process data")

    console.log("task 2")
}) */
