// async function getData(){
//     return new Promise((resolve, reject)=>{
//         setTimeout(() => {
//             resolve(455)
//         }, 3500);
//     }
//     )
// }

async function getData(){
    // Simulate getting data from a server 
    let x = await fetch('https://jsonplaceholder.typicode.com/todos/1') //  fetch api ko 2 baar parse karna padta hai theres 2 times we need to get the data one for fetch and other for parsing 
    let data = await x.json()
    console.log(data)
}


async function main(){
    console.log("Loading modules")

    console/log("Doing something")

    console.log("Loading the data")

    let data = await getData()

    console.log(data)

    console.log("Processing data")

}

main()