export default class ReclamoCrearDto {
    constructor(data) {
        this.idUsuario = data.idUsuario;
        this.tipoServicio = data.tipoServicio; // energía, agua, internet, gas, otros
        this.descripcion = data.descripcion;
        this.estado = data.estado || 'Abierto'; // Abierto, En proceso, Resuelto, Cerrado
        this.fechaCreacion = data.fechaCreacion || new Date();
    }
}
