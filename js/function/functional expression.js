const newPost = (post, addedAt = Date()) =>({
    ...post,
    addedAt,
})
const firstPost = {
    id: 22,
    author: 'Nikita',
}
const otvet = newPost(firstPost)
console.log(otvet)



