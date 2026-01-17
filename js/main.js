fetch("../partials/header.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("header").innerHTML = data;
  });

fetch("../partials/footer.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  });

function toggleMenu(){
    const nav = document.getElementById("mainNav");
    nav.style.display = (nav.style.display === "block") ? "none" : "block";
}

function toggleMenu(){
    const nav = document.getElementById("mainNav");

    /* Slide menu open/close */
    nav.classList.toggle("active");

    /* Lock body scroll when menu open */
    document.body.classList.toggle("nav-open");
}


/* Mobile dropdown click */
document.querySelectorAll('.menu-item > .menu-btn').forEach(btn=>{
    btn.addEventListener('click', function(e){
        if(window.innerWidth <= 992){
            e.preventDefault();
            this.parentElement.classList.toggle('open');
        }
    });
});


