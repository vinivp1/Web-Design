const objects = {
plastic: {
icon: "🧴",
name: "Garrafa PET",
category: "Plástico",
confidence: 98,
recommendation:
"Este material é reciclável. Descarte na lixeira destinada a plásticos."
},

paper: {
icon: "📄",
name: "Papel",
category: "Papel",
confidence: 96,
recommendation:
"Papel limpo e seco pode ser reciclado. Evite descartar papéis contaminados."
},

glass: {
icon: "🍾",
name: "Garrafa de vidro",
category: "Vidro",
confidence: 99,
recommendation:
"O vidro é reciclável. Manuseie com cuidado e descarte na categoria de vidro."
},

metal: {
icon: "🥫",
name: "Lata de alumínio",
category: "Metal",
confidence: 97,
recommendation:
"O alumínio é altamente reciclável. Sempre que possível, esvazie e limpe a embalagem."
}
};

const buttons = document.querySelectorAll(".object-button");

const previewIcon = document.getElementById("previewIcon");
const previewText = document.getElementById("previewText");
const material = document.getElementById("material");
const category = document.getElementById("category");
const confidence = document.getElementById("confidence");
const progressBar = document.getElementById("progressBar");
const recommendation = document.getElementById("recommendation");

buttons.forEach(button => {
button.addEventListener("click", () => {

buttons.forEach(item => item.classList.remove("active"));
button.classList.add("active");

const type = button.dataset.type;
const object = objects[type];

// Simula o processamento da inteligência artificial
previewIcon.style.transform = "scale(0.7)";
previewText.textContent = "Analisando imagem...";

material.textContent = "Processando...";
category.textContent = "--";
confidence.textContent = "--";
progressBar.style.width = "0%";

setTimeout(() => {

previewIcon.textContent = object.icon;
previewIcon.style.transform = "scale(1)";
previewText.textContent = "Objeto identificado";

material.textContent = object.name;
category.textContent = object.category;

confidence.textContent = `${object.confidence}%`;

setTimeout(() => {
progressBar.style.width = `${object.confidence}%`;
}, 100);

recommendation.textContent = object.recommendation;

}, 900);
});
});


// Pequena animação ao entrar nas seções
const sections = document.querySelectorAll(
".step, .tech-content, .demo-info, .ai-panel"
);

const observer = new IntersectionObserver(
entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";
}
});
},
{
threshold: 0.15
}
);

sections.forEach(section => {
section.style.opacity = "0";
section.style.transform = "translateY(25px)";
section.style.transition = "opacity .7s ease, transform .7s ease";

observer.observe(section);
});