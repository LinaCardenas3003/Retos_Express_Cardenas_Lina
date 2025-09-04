export default class ReclamoEstadoActualizarDto {
    constructor(data) {
        this.estado = data.estado; // Abierto, En proceso, Resuelto, Cerrado
    }
}
