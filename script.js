function fn() {
    console.log("Hello World");
    return [
        1,
        2,
        3,
        () => [12, 34, 56, 34, 67],
        5,
        6,
        7,
        8]
}

// const arr = fn()[3]()

// const Arr = fn()
// const arr = Arr[3]()
// arr.pop()

// const f = x => x => x => x * x

// const fc = x => {
//     return x => x * x
// }



// arr.forEach((value, index, arr) => {
//     console.log("For Each :", value)
//     console.log("Index :", index)
//     console.log("arr :", arr)
// })


// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i])
// }

// const ans = arr.forEach((value, index) => {
//     console.log("Value ", value * 5)
// })


// console.log(arr)

// const ans = arr.map((value, index) => {
//     console.log("Value ", value * 5)

//     return value * value * value
// })

//[A,A]

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
// const ans = arr.filter((value, index) => {
//     console.log("value : ", value)
//     return value > 10
// })