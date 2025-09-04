export default class UsuarioRespuestaDto {
    constructor(data) {
        this.id = data._id;
        this.nombre = data.nombre;
        this.documento = data.documento;
        this.direccion = data.direccion;
        this.telefono = data.telefono;
        this.email = data.email;
        this.fechaCreacion = data.fechaCreacion;
    }
}
