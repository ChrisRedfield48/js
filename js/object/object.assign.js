const person = {
    name: 'Nikita',
    age: 17
}
const person2 = Object.assign({}, person)
person2.age = 18
person.country = 'Russia, Mos-Obl'
person2.country = 'Russia'
console.log(person)
console.log(person2)