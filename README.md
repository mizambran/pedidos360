Pedidos 360 :

¿Qué resuelve?
Gestión, seguimiento y control de pedidos de clientes, stock, pagos y envios.

¿Qué NO resuelve?
Seguimiento de cuentas corrientes, cuestiones impositivas.

* Historias de usuario:
- Admin:
- Como admin quiero un dashboard donde pueda ver un resumen de clientes / pedidos para tomar decisiones comerciales
- Como admin quiero poder crear/editar/inhabilitar usuario para nuevos empleados o empleados que ya no estan mas 
- Como admin quiero ver una auditoria de pedidos, pagos, envios anulados para controlar que esten justificados
- Como admin quiero ver un historico de los ajustes de stock realizados para controlar que no me esten robando

- Cliente:
- Como cliente quiero poder armar un carrito de compras y luego poder pagarlo
- Como cliente quiero conocer el costo y tiempo de envío que tendrá mi pedido para saber si lo espero o paso a retirar de la sucursal
- Como cliente quiero poder tener un seguimiento de mi pedido para quedarme tranquilo que no tendré que buscar otro proveedor
- Como cliente quiero poder ver cuales son las formas de pago para evaluar con cual voy a pagar

- Ventas:
- Como vendedor quiero poder organizar los pedidos de acuerdo a un estado para que no se me pasé ninguno
- Como vendedor quiero poder filtrar aquellos pedidos que estan pendientes para aceptar/cancelar de forma mas rápida y ordenada
- Como vendedor quiero poder ver la trazabilidad de los pedidos para informar a los clientes su estado

* Usuarios:
- Admin
- Gerente 
- Ventas 
- Depósito
- Cliente

* Roles y permisos:

- Accesos total (admin)

Gerente:
- Pedidos: Agregar, asignar, editar, cancelar, borrar. Cargas propias y de terceros 
- Stock: Agregar, editar, anular. Cargas propias y de terceros
- Pagos: Agregar, editar. Cargas propias y de terceros 
- Envios: Agregar, editar, anular. Cargas propias y de terceros
- Articulos: Agregar, editar, borrar.
- Reportes: Pagos, seguimiento de envíos, control y ajuste de stock.

Ventas:
- Pedidos: Agregar, editar, asignar, cancelar. Cargas propias y de terceros  
- Pagos: Agregar. 

Depósito:
- Pedidos: Recepcionar, despachar, cancelar. Carga de terceros
- Stock: Agregar.
- Envios: Agregar.  

Cliente:
- Pedidos: Agregar, editar, cancelar. Solo cargas propias 
- Pagos: Agregar.


Estados de pedidos: 
- Pendiente: aquellos que ingresan
- Aceptado: "Pendientes" que se valido que SI hay stock disponible para despachar.
- Aceptado parcial: "Pendientes" que se valido que no hay stock suficiente para despachar todo el pedido. Notificación al cliente, esperar aprobación
- En preparación: "Aceptado" que fue asignado a "Depósito" y "Aceptado parcial" que fue aprobado por el cliente.
- Enviado: Entregado al servicio de lógistica o al personal de ventas.
- Entregado: Recibido por el cliente, ya sea por envío a domicilio o en la sucursal. Con "Observación" de que forma fué entregado (logística o en sucursal)
- Entregado parcial: El cliente retira solo una parte del pedido (no tiene el dinero, no fue lo que pidió, se equivoco, etc). Con "Observación" de motivo
- Cancelado: Cancelado por el cliente, ventas o depósito por algún motivo. Con "Observación" de motivo


Estados Ventas: Pendiente, Aceptado / Aceptado parcial, En preparación, Enviado
Estados Depósito: En preparación, Enviado
