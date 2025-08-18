import person from './helloworld.js'

const man = person ("john", "doe", 18)

console.log(man.fullname(),man.isadult() ? "is an adult" : "is not an adult");