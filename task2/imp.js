// default export ---->import process(we use any name and no need to use{})
import greater from "./message.js"
console.log(greater(4,2))

// namedexport ---->import process(we use exact name and need to use{})
import {ram} from "./message.js"
console.log(ram())
