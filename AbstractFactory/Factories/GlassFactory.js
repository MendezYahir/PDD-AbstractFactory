class GlassFactory extends AbstractFactory {

    createForm() {
        const form = document.createElement("form");
        form.className = "glass";
        return form;
    }

    createInput(placeholder) {
        const input = document.createElement("input");
        input.placeholder = placeholder;
        return input;
    }

    createButton(text) {
        const button = document.createElement("button");
        button.textContent = text;
        return button;
    }
}