const pesonOne = {
    name: 'Nikita',
    age:21
}
function increasePersinAge(person){
    person.age += 1
    return person
}

increasePersinAge(pesonOne)
console.log(pesonOne.age)