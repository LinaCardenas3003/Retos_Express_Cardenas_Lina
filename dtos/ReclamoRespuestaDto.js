export default class ReclamoRespuestaDto {
    constructor(data) {
        this.id = data._id;
        this.idUsuario = data.idUsuario;
        this.tipoServicio = data.tipoServicio;
        this.descripcion = data.descripcion;
        this.estado = data.estado;
        this.fechaCreacion = data.fechaCreacion;
        this.fechaActualizacion = data.fechaActualizacion;
    }
}
