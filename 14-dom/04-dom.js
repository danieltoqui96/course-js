let el = document.createElement("p");
el.innerText = "elemento creado";

// texto y nodos
document.body.append(el);

// eliminar
el.remove();

document.body.prepend(el);

let div = document.createElement("div");
div.innerText = "Soy un texto";

el.replaceWith(div);
document.body.replaceChild(el, div);
document.body.removeChild(el);
document.body.appendChild(el);

// document.body.insertBefore(div, el);
document.body.insertAdjacentElement("beforebegin", div);
