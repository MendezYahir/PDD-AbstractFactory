class DarkFactory extends AbstractFactory {

    createForm() {
        const form = document.createElement("form");
        form.className = "dark";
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