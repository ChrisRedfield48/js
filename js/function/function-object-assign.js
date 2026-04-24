const personOne = {
    name:'Nikita',
    age: 18
}

function increasePersonAge(person) {
    const updatePerson = Object.assign({}, person)
    updatePerson.age += 1
    return updatePerson
}
const updatedPersonOne = increasePersonAge(personOne)
console.log(personOne)
console.log(updatedPersonOne.age)