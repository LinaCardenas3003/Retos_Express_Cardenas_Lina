export default class ReclamoActualizarDto {
    constructor(data) {
        this.estado = data.estado; // Abierto, En proceso, Resuelto, Cerrado
        this.descripcion = data.descripcion;
    }
}
