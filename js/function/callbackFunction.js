function anotherFunction() {
}

function fnWithCallback(callbackFunctoin){
    callbackFunctoin()
}
fnWithCallback(anotherFunction)
// ==================================
function printMyname(){
    console.log('Nikita')
}
console.log('Start')
setTimeout(printMyname, 1000)