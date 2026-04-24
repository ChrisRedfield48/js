const person = {
    name: 'Nikita',
    age: 17
}
const person2 = JSON.parse(JSON.stringify(person))
person2.name = 'Dania'

console.log(person)
console.log(person2)