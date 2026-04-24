class NumbersArray extends Array {
    sum() {
        return this.reduce((el, acc) => acc += el, 0)
    }
}

const myArray = new NumbersArray(2, 5, 7)

console.log(myArray)
myArray.sum()
// сворачивает(редуцирует) массив в одно итоговое значение, последовательно применяя функцию - callback к каждому элементу слева направо и накапливая промежуточный результат.