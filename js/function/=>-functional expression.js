function newPost (post, addedAt = Date(), b){
    b = {
        ...post,
        addedAt: addedAt
    }
    return b
}
const firstPost = {
    id: 1,
    author: 'Nikita',
}
const otvet = newPost(firstPost)

console.log(otvet)

function newEay (post, addedAt = Date()){
    return {
        ...post,
        addedAt: addedAt
    }
}
const first = {
    id: 2,
    author: 'Nikita',
}
const otvey = newPost(first)

console.log(otvey)


const mFunction = (post, addedAt = Date ()) => {
    return {
        ...post,
        addedAt: addedAt,
    }
}
const firsta = {
    id: 22,
    author: 'Nikita',
}
const otvety = mFunction(firsta)
console.log(otvety)


