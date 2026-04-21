// NAV ACTIVE SCROLL
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(link => {
                link.classList.remove('active');
                document.querySelector('nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};

// MENU TOGGLE
document.querySelector(".menu-btn").onclick = () => {
    document.querySelector("nav").classList.toggle("active");
};

// TYPING EFFECT
const texts = ["Frontend Developer","Web Designer","Freelancer"];
let i=0, j=0, current="", deleting=false;

function type(){
    if(i < texts.length){
        if(!deleting && j <= texts[i].length){
            current = texts[i].substring(0,j++);
        } else if(deleting && j >= 0){
            current = texts[i].substring(0,j--);
        }

        document.getElementById("typing").textContent = current;

        if(j == texts[i].length) deleting = true;
        if(j == 0){ deleting=false; i++; if(i==texts.length) i=0; }
    }
    setTimeout(type, deleting?50:100);
}
type();

// EMAILJS
(function(){
    emailjs.init("g15L-ErcVrIPaf2Sf");
})();

document.getElementById("contact-form").addEventListener("submit", function(e){
    e.preventDefault();

    emailjs.sendForm("service_17daz4d","template_l03xbeh",this)
    .then(()=>{
        document.getElementById("status").innerText="Message Sent!";
    },()=>{
        document.getElementById("status").innerText="Failed!";
    });

    this.reset();
});