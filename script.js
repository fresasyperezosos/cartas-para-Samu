const letters = {
    "miss-you": {
        title: "Todos los días pienso en ti",
        message:
            `Si no nos hemos visto en varios días y me extrañas, quiero que sepas que siempre estás en mi corazón.
            Cuando no estamos juntos sigo pensando en tí y te amo muchísimo.`
    },

    "bad-day": {
        title: "Sé que puedes con esto",
        message:
        `Eres un hombre muy fuerte y capaz. 
        Es normal tener días difíciles.
        Descansa, tómate el tiempo de sentir y luego, como siempre lo haces, 
        sigue adelante. 
        Animos mi amorcito, te amo.`
    },

    "need-a-hug": {
        title: "Aquí estoy para tí",
        message:
            `No puedo abrazarte y darte amor y mimos ahora, pero no te imaginas cuanto desearía hacerlo.
            Te mereces todo el amor del mundo y ya pronto podré abrazarte.
            Te amo con todo mi corazón.`
    },

    "cant-sleep": {
        title: "¡Que emoción!",
        message:
            `Estamos en un momento hermoso de nuestras vidas en que cada día está lleno de oportunidades maravillosas.
            Me hace muy feliz poder compartir esta alegría contigo.
            Lo que sea que te emocione ¡Me emociona a mí también!`
    },

    "love-you": {
        title: "Todo es posible para tí",
        message:
            `Hay días en que el rumbo se pierde.
            Si no recuerdas que es lo que te motiva a seguir trabajando por tus sueños, piensa en todo lo que has logrado. 
            Todo tiene su proceso y poco a poco vas a volver a encontrarte`
    },

    "thinking-of-you": {
        title: "Gracias por tu amor",
        message:
            `Holi...
            ¿Que piensas?
            Ya sean recuerdos de algo que hicimos o algo que te emocione, en realidad cualquier cosa...
            Me hace mucha ilusión imaginarte pensando en mi. 
            Yo pienso en tí siempre, me hace muy feliz saber que estás en mi vida y agradezco mucho el tiempo que hemos pasado juntos.
            Te amo muchote.`
    }
};

// fetching the letter name
const params = new URLSearchParams(window.location.search);
const letterId = params.get("letter");

const letter = letters[letterId];

if (letter) {
    document.getElementById("letter-title").innerHTML = letter.title;
    document.getElementById("letter-message").textContent = letter.message;
} else {
    document.getElementById("letter-title").textContent = "No encuentro tu cartita";
    document.getElementById("letter-message").textContent = "Hmm esta carta no existe";
}

const letterText = document.querySelector(".letter-text");
const gif = document.querySelector(".opening-gif");

const preloadFinal = new Image();
preloadFinal.src = "Imagenes/letter-final.png";
setTimeout(() => {
    gif.src = "Imagenes/letter-final.png";
    letterText.classList.remove("hidden")
}, 900);
