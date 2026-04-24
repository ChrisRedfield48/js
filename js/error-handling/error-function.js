const fnWithError = () => {
    throw new Error('Dania lox')
}
fnWithError()
console.log('Continue...')