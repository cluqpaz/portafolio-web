export interface tipoObra {
    id: number;
    titulo: string;
    imagen: string;
    descripcion: string;
    etiqueta: string;
    fecha: string;
}

export const ListaObras : tipoObra[] = [
    {
        id: 1,
        titulo: "El imperialismo es un tigre de papel",
        imagen: "tigre_de_papel.jpg",
        descripcion: "",
        etiqueta: "Artes visuales",
        fecha: "XX/XX/2026"
    },{
        id: 2,
        titulo: "Nuestro común objetivo",
        imagen: "nuestro_comun_objetivo.jpg",
        descripcion: "",
        etiqueta: "Artes visuales",
        fecha: "02/11/2026"
    },{
        id: 3,
        titulo: "Gobierne quien gobierne",
        imagen: "gobierne_11N.jpg",
        descripcion: "",
        etiqueta: "Artes visuales",
        fecha: "02/11/2026"
    },{
        id: 4,
        titulo: "La ley nos burla",
        imagen: "cartel_la_ley.png",
        descripcion: "Cartel en serigrafía",
        etiqueta: "Artes visuales",
        fecha: "02/11/2026"
    },{
        id: 5,
        titulo: "Luchar, fracasar",
        imagen: "cartel_luchar.png",
        descripcion: "Cartel en serigrafía",
        etiqueta: "Artes visuales",
        fecha: "02/11/2026"
    },{
        id: 6,
        titulo: "No hem estat res",
        imagen: "cartel_no_hem_estat_res.png",
        descripcion: "Cartel en serigrafía",
        etiqueta: "Artes visuales",
        fecha: "02/11/2026"
    },{
        id: 7,
        titulo: "Sáhara Libre",
        imagen: "cartel_sahara.png",
        descripcion: "Cartel en serigrafía",
        etiqueta: "Artes visuales",
        fecha: "02/11/2026"
    },
    ]