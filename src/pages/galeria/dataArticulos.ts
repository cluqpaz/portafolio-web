export interface tipoArticulo {
    id: number;
    titulo: string;
    categoria: string;
    imagen: string;
    fecha: string;
    cuerpo: string;
}

export const ListaArtic : tipoArticulo[] = [
    {
        id: 1,
        titulo: "Errores y aciertos del realismo socialista en la URSS",
        categoria: "ARTÍCULO",
        imagen: "lenin_rojinegro.png",
        fecha: "XX/XX/2026",
        cuerpo: ""
    },{
        id: 2,
        titulo: "La pluma y el fusil: el trabajo cultural durante la Revolución Cultural china",
        categoria: "ARTÍCULO",
        imagen: "revolucioncultural.jpg",
        fecha: "30/11/2026",
        cuerpo: ""
    },{
        id: 3,
        titulo: "Gobierne quien gobierne",
        categoria: "ARTÍCULO",
        imagen: "vaga_general_rojo.jpg",
        fecha: "02/11/2026",
        cuerpo: ""
    }
]