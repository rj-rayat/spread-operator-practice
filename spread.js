const list1 = [1,35,75,65]
const max = Math.max(...list1)
console.log(max)
const list2 = [...list1]
list2.push(5)
console.log(list1)
console.log(list2)
const list3 = [...list1, ...list2]
const person = {name:"rayat", age:25}
const more = {height:"5 Feet", weight:"55"}
const overall ={address:"Feni", Skill:"Programming", ...more, ...person}
console.log(list3)
console.log(overall)

const sum = (a, b, c) => a + b+ c
const list4 = [56, 89,45]
console.log(sum(...list4))