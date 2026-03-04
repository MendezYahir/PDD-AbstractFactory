function changeFamily(type) {

    let factory;

    switch(type) {
        case "neo":
            factory = new NeoFactory();
            break;
        case "glass":
            factory = new GlassFactory();
            break;
        case "dark":
            factory = new DarkFactory();
            break;
        case "minimal":
            factory = new MinimalFactory();
            break;
        default:
            return;
    }

    const container = document.getElementById("container");
    container.innerHTML = "";

    const form = factory.createForm();

    form.appendChild(factory.createInput("Nombre"));
    form.appendChild(factory.createInput("Apellido"));
    form.appendChild(factory.createInput("Correo"));
    form.appendChild(factory.createInput("Teléfono"));
    form.appendChild(factory.createButton("Enviar"));

    container.appendChild(form);
}