const userProfile = {
    name: 'Nikita',
    commentsQty: 23,
    nasSignedAdreement: false,
    country: 'Russia'
}

const userInfo = ({name, commentsQty}) => {
    if (!commentsQty){
        return `User ${name} has no comments`
    }
return `User ${name} has ${commentsQty} comments`
}
const otvetX = userInfo(userProfile)
console.log(otvetX)