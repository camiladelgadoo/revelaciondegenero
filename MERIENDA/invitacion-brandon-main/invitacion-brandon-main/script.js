// =========================================
// DESPEDIDA DE SOLTERO
// Brandon Gabriel
// =========================================

// Fecha del evento
const eventDate = new Date("2026-07-19T15:00:00").getTime();

// Elementos del contador
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

// =========================================
// CONTADOR
// =========================================

function updateCountdown(){

    const now = new Date().getTime();

    const distance = eventDate - now;

    if(distance <= 0){

        document.getElementById("countdown").innerHTML = `
            <div class="time-finished">
                🎉 ¡Llegó el gran día!
            </div>
        `;

        return;

    }

    days.textContent = Math.floor(distance / (1000 * 60 * 60 * 24));

    hours.textContent = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    minutes.textContent = Math.floor(
        (distance % (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    seconds.textContent = Math.floor(
        (distance % (1000 * 60))
        /
        1000
    );

}

updateCountdown();

setInterval(updateCountdown,1000);

// =========================================
// ABRIR INVITACIÓN
// =========================================

const welcome = document.getElementById("welcome");

const openInvitation = document.getElementById("openInvitation");

openInvitation.addEventListener("click",()=>{

    welcome.style.opacity="0";

    setTimeout(()=>{

        welcome.style.display="none";

    },700);

});

// =========================================
// SCROLL ANIMATION
// =========================================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

sections.forEach(section=>{

    section.classList.add("fade-up");

    observer.observe(section);

});
// =========================================
// FORMULARIO DE CONFIRMACIÓN
// =========================================

const form = document.getElementById("confirmationForm");

const responseMessage = document.getElementById("responseMessage");

const closeMessage = document.getElementById("closeMessage");

const responseText = document.getElementById("responseText");

let sending = false;

form.addEventListener("submit", async function(e){

    e.preventDefault();

    if(sending) return;

    sending = true;

    const name = document.getElementById("name").value.trim();

    const attendance = document.querySelector(
        'input[name="attendance"]:checked'
    );

    const comments = document.getElementById("comments").value.trim();

    if(name === ""){

        alert("Escribe tu nombre.");

        sending = false;

        return;

    }

    if(!attendance){

        alert("Selecciona una opción.");

        sending = false;

        return;

    }

    // =========================================
    // AQUÍ PEGAREMOS LA URL DE GOOGLE APPS SCRIPT
    // =========================================

    
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw15klkRcFFogfVfyYkkGEohXYKZy46tQKyL16ngyh4c3KRUdg7ylUASLbs3gkFAzQI/exec";
    if(SCRIPT_URL !== ""){

        try{

            await fetch(SCRIPT_URL,{

                method:"POST",

                mode:"no-cors",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    nombre:name,

                    asistencia:attendance.value,

                    comentarios:comments

                })

            });

        }catch(error){

            console.log(error);

        }

    }

    responseText.innerHTML = `
        Gracias <strong>${name}</strong>.<br><br>
        Tu respuesta fue registrada correctamente.
    `;

    responseMessage.style.display = "flex";

    form.reset();

    sending = false;

});

// =========================================
// CERRAR MENSAJE
// =========================================

closeMessage.addEventListener("click",()=>{

    responseMessage.style.display="none";

});

// =========================================
// CERRAR CON ESC
// =========================================

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        responseMessage.style.display="none";

    }

});