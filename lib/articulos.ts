const listaArticulos: Articulo[] = [
    {
        cod_articulo: 1001,
        descripcion: "Teclado Mecánico RGB Redragon Kumara",
        precio_compra: 38000,
        precio_venta: 55000,
        stock: 15
    },
    {
        cod_articulo: 1002,
        descripcion: "Mouse Inalámbrico Logitech G305",
        precio_compra: 32000,
        precio_venta: 48000,
        stock: 22
    },
    {
        cod_articulo: 1003,
        descripcion: "Monitor LED 24\" Samsung IPS 75Hz",
        precio_compra: 145000,
        precio_venta: 195000,
        stock: 8
    },
    {
        cod_articulo: 1004,
        descripcion: "Auriculares Gamer HyperX Cloud Stinger",
        precio_compra: 42000,
        precio_venta: 63000,
        stock: 12
    },
    {
        cod_articulo: 1005,
        descripcion: "Disco Sólido SSD Kingston 480GB",
        precio_compra: 29000,
        precio_venta: 43500,
        stock: 30
    },
    {
        cod_articulo: 1006,
        descripcion: "Memoria RAM DDR4 8GB 3200MHz Corsair",
        precio_compra: 21000,
        precio_venta: 32000,
        stock: 25
    },
    {
        cod_articulo: 1007,
        descripcion: "Webcam Full HD 1080p Logitech C920",
        precio_compra: 65000,
        precio_venta: 92000,
        stock: 6
    },
    {
        cod_articulo: 1008,
        descripcion: "Pad Mouse XL Antideslizante 80x30cm",
        precio_compra: 7500,
        precio_venta: 14000,
        stock: 40
    }
];



const validarArticulo = (data:Articulo) => {
    let mensaje:string
    if(!Number.isFinite(data.cod_articulo) || data.cod_articulo <= 0){
        return mensaje = "El cod de art tiene que ser mayor a 0"
    }
    if(data.descripcion.trim() === ""){
        return mensaje = "La descripción no puede estar vacia"
    }
    if(!Number.isFinite(data.precio_compra) || data.precio_compra < 0){
        return mensaje = "El precio de compra tiene que ser un numero mayor a 0"
    }
    if(!Number.isFinite(data.precio_venta) || data.precio_venta < 0 || data.precio_venta <= data.precio_compra ){
        return mensaje = "El precio de venta tiene que ser un número mayor a 0"
    }
    if(!Number.isFinite(data.stock) || data.stock <= 0){
        return mensaje = "El stock tiene que ser un número mayor a 0"
    }
    return mensaje = "ok"
}


export const crearArticulo = (data:Articulo) => {
    let mensaje = validarArticulo(data)
    if(mensaje !== "ok"){
        return mensaje
    }
    listaArticulos.push(data)
}

export const editarArticulo = (data:Articulo) => {

}