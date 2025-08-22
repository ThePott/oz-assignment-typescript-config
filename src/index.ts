console.log("Hello Typescript");

let numberVal: number = 4
let stringVal: string = "Hello world"
let booleanVal: boolean = false
let nullVal: null = null
let anyVal: any = "ANYTHING_IS_POSSIBLE"

const arrayForTable = [numberVal, stringVal, booleanVal, nullVal, anyVal]

console.table(arrayForTable)

arrayForTable[0] = 8
arrayForTable[1] = "some cool text"
arrayForTable[2] = true
arrayForTable[3] = null
arrayForTable[4] = {}

console.table(arrayForTable)