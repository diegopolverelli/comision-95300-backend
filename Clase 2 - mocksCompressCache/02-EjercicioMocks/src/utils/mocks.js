import {fakerES_MX as fa} from "@faker-js/faker"

/*
    nroComp: String,
    fecha: String,
    cliente: {
        nombre: String,
        apellido: String,
        dni: String,
        email: String
    },
    carrito: [
        {
            producto: String, 
            precio: Number, 
            cantidad: Number, 
            id: String
        }
    ],
    total: Number
 */

const getProducto=()=>{
    let producto=fa.commerce.product()
    let precio=fa.number.float({min:1800, max:28000, multipleOf: .25})
    let cantidad=fa.number.int({min:1, max: 12})
    let id=fa.database.mongodbObjectId()

    return {producto, precio, cantidad, id}
}    

const getCliente=()=>{
    let nombre=fa.person.firstName()
    let apellido=fa.person.lastName()
    let email=fa.internet.email({firstName: nombre, lastName: apellido})
    let dni=fa.number.int({min:10600000, max: 56000000})
    return {
        nombre,
        apellido,
        dni,
        email,
    }
}

// console.log(getCliente())
// console.log(getProducto())

export const getTicket=()=>{
    let nroComp="0002-"+"000"+fa.string.numeric({length:5, allowLeadingZeros: true})
    let fecha=fa.date.past({ years: { min: 0, max: 2 } })
    let cliente=getCliente()
    let carrito=[]
    let total=0
    for(let i=0; i<fa.number.int({min:1, max:20}); i++){
        let producto=getProducto()
        carrito.push(producto)
        total+=producto.cantidad*producto.precio
    }
    return {
        nroComp, 
        fecha, 
        cliente, 
        carrito, 
        total
    }
}