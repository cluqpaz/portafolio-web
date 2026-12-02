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
        descripcion: "Sabemos que los próximos años van a ser años de lucha y turbulencia. Sabemos que ahora somos pequeños, pero seremos grandes. Estamos dispersos, pero nos estamos organizando. Tenemos que asumir muchos retos, pero nos prepararemos.\n\nNo hay tiempo que perder, no daremos tregua a la reacción y sus representantes.\n\n¡Seremos la tumba de la reacción y el fascismo!",
        etiqueta: "Artes visuales",
        fecha: "30/11/2026"
    },{
        id: 3,
        titulo: "Gobierne quien gobierne",
        imagen: "gobierne_11n.jpg",
        descripcion: "Ante este momento de incertidumbre, no olvidemos que nuestra lucha será el único camino.\n\nAspiramos a construir una sociedad donde nuestros derechos no sean objeto de chantaje, donde seamos la clase obrera quienes decidamos democráticamente sobre todo, donde la producción esté al servicio del pueblo.Para ello necesitamos organizar una revolución.\n\nEsto no es utópico: las revoluciones socialistas del siglo XX demuestran que el capitalismo no es el orden natural de las cosas, que de la misma manera que este sistema se impuso a sangre y fuego con las revoluciones burguesas, puede ser barrido con las revoluciones proletarias, como actualmente ondean en Filipinas e India, y como haremos ondear de nuevo en todo el mundo.",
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