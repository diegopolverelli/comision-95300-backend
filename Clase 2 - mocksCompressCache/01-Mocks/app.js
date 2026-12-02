import Chance from "chance"
import {fakerES_MX as fa} from "@faker-js/faker"
import fs from "fs"

const chance=new Chance()

const names=["Juan", "Mateo", "Ana", "Lucia", "Mariela"]  // 0, 4
const surnames=["Aguirre", "Perez", "Smith", "Lopez", "Valencia"]
const domains=["hotmail.com", "gmail.com", "coder.com"]

const getUser=(index)=>{
    // let id=chance.guid()
    let id=fa.database.mongodbObjectId()
    // let firstName=names[index % names.length]
    // let firstName=  chance.name({ nationality: 'it' });
    let firstName=  fa.person.firstName()
    // let lastName=surnames[index % surnames.length]
    // let lastName=chance.last({nationality:"it"})
    let lastName= fa.person.lastName()
    // let email=`${firstName}.${lastName}@${domains[index % domains.length]}`
    // let email=`${firstName}.${lastName}@${chance.domain()}`.replaceAll(" ", "").toLowerCase()
    let email= fa.internet.email({firstName, lastName, provider: "coderhouse.com", })

    return {
        id,
        firstName, 
        lastName, 
        email,
    }
}

let cantUsers=10000 // req.query
const users=[]
for(let i=0; i<cantUsers; i++){
    users.push(getUser(i))
}

console.log(users)
fs.writeFileSync("./users.json", JSON.stringify(users, null, 5))
