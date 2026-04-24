const fnWithError = () =>{
    throw new Error('Dania lox')
}
try {
    fnWithError()
} catch (error){
    console.error(error)
    console.log(error.message)
}
console.log('Fihish')