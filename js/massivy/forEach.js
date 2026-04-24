const myArray = [1, 2, 3]
console.log(myArray)
const res = myArray.forEach(el => console.log(el * 2))

console.log(myArray)

console.log(res) //- выполняет только перебор элементов и действия над ними, ни больше ни меньше
// ===========================

const myArray1 = ['first', 'second', 'third']
myArray1.forEach((element, index) => {
    console.log(element, index)
})
