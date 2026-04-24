const objectA = {
    a:10,
    b:true
}
const copyofA = objectA
copyofA.c = 'abc'

const threeA = objectA
threeA.d = 'dania lox'
objectA.a = 200000
console.log(objectA.a)