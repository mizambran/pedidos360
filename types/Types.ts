
// permitir al admin agregar mas propiedades
type Articulo = {
    cod_articulo:number,
    //cod_fabricante: string,
    //cod_barra:number, // int64 (bignit) --> para la base de datos
    descripcion:string,
    precio_compra:number,
    precio_venta:number,
    //iva:
    //margen: --> evaluar si es necesario
    stock:number
}

type Estado = "Completado" | "Pendiente" | "Aceptado" | "Aceptado Parcial" | "Rechazado" | "Cancelado" | "En preparacion"

type Pedido = {
    articulos: Articulo[],
    subtotal: number,
    iva21: number,
    iva105: number,
    iva27: number,
    total_percep: number,
    total:number,
    total_pagado: number,
    estado: Estado
}

type Rol = "cliente" | "ventas" | "deposito" | "gerente" | "admin"

type Usuario = {
    email:string,
    password:string,
    rol:Rol   
}

type CategoriaCliente = "Minorista" | "Mayorista"

type Cliente = {
    nombre_y_apellido:string,
    edad:number,
    domicilio:string,
    localidad:string,
    provincia:string,
    celular:number,
    categoria_cliente: CategoriaCliente
}