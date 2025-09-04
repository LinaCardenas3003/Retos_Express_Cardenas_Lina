export default class Usuario {
    constructor(data) {
        this.nombre = data.nombre;
        this.documento = data.documento;
        this.direccion = data.direccion;
        this.telefono = data.telefono;
        this.email = data.email;
        this.fechaCreacion = new Date();
    }

    static getNombreColeccion() {
        return 'usuarios';
    }

    static getEsquema() {
        return {
            nombre: { type: String, required: true },
            documento: { type: String, required: true, unique: true },
            direccion: { type: String, required: true },
            telefono: { type: String, required: true },
            email: { type: String, required: true, unique: true },
            fechaCreacion: { type: Date, default: Date.now }
        };
    }
}
