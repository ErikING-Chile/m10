export const siteConfig = {
    name: "M10",
    description: "Arriendo de Grúas Torre y Grúas Móviles",
    contact: {
        phone_primary: "+56 2 2738 5815",
        phone_secondary: "+56 2 2738 5816",
        phone_sales: "+56 2 2355 9300",
        whatsapp: "+56 9 9939 1194",
        email_contact: "contacto@m10.cl",
        email_sales: "jsanmartin@m10.cl",
        address: "Cacique Colin 9200, Km 8,5 del camino a Lampa, Lampa, Santiago de Chile",
        schedule: "Lun–Vie 9:00–18:00",
        map_url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3336.066762394504!2d-70.8525006!3d-33.2641667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c11b1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sCacique%20Col%C3%ADn%209200%2C%20Lampa%2C%20Regi%C3%B3n%20Metropolitana!5e0!3m2!1ses!2scl!4v1620000000000!5m2!1ses!2scl", // Placeholder coord
    },
    links: {
        intranet: "https://m10.clicdata.com",
        clicdata: "https://m10.clicdata.com",
        partner_andamios: "#", // To be defined
        cotizar_external: "https://form.jotform.com/...", // Placeholder
        linkedin: "#",
        facebook: "#",
        instagram: "#",
    },
    menu: [
        { name: "Inicio", href: "/" },
        { name: "Nosotros", href: "/nosotros" },
        {
            name: "Productos",
            href: "/productos",
            submenu: [
                { name: "Grúas Móviles", href: "/productos/gruas-moviles" },
                { name: "Grúas Torre", href: "/productos/gruas-torre" },
                { name: "Alzaprimas & Andamios", href: "/productos/alzaprimas-andamios" },
            ]
        },
        { name: "Política de Calidad", href: "/politica-calidad" },
        { name: "Intranet", href: "/intranet" },
        { name: "ClicData", href: "/clicdata" },
        { name: "Contacto", href: "/contacto" },
    ]
};
