export default class UsuarioActualizarDto {
    constructor(data) {
        this.nombre = data.nombre;
        this.documento = data.documento;
        this.direccion = data.direccion;
        this.telefono = data.telefono;
        this.email = data.email;
    }
}
