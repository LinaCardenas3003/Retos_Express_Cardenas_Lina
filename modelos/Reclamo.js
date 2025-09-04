export default class Reclamo {
    constructor(data) {
        this.idUsuario = data.idUsuario;
        this.tipoServicio = data.tipoServicio;
        this.descripcion = data.descripcion;
        this.estado = data.estado || 'Abierto';
        this.fechaCreacion = new Date();
        this.fechaActualizacion = new Date();
    }

    static getNombreColeccion() {
        return 'reclamos';
    }

    static getEsquema() {
        return {
            idUsuario: { type: String, required: true },
            tipoServicio: { 
                type: String, 
                required: true,
                enum: ['energía', 'agua', 'internet', 'gas', 'otros']
            },
            descripcion: { type: String, required: true },
            estado: { 
                type: String, 
                required: true,
                enum: ['Abierto', 'En proceso', 'Resuelto', 'Cerrado'],
                default: 'Abierto'
            },
            fechaCreacion: { type: Date, default: Date.now },
            fechaActualizacion: { type: Date, default: Date.now }
        };
    }
}
