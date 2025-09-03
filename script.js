document.getElementById("download-resume").addEventListener("click", function () {

    const resumeUrl = "assets/Abhishek_Resume.pdf";

    
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Abhishek_Resume.pdf"; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});


function showProject(title, desc, url) {
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDesc").innerText = desc;

    const btn = document.getElementById("modalBtn");
    btn.onclick = function () {
        window.open(url, "_blank"); 
        closeModal(); 
    };

    document.getElementById("projectModal").style.display = "block";
}

function closeModal() {
    document.getElementById("projectModal").style.display = "none";
}


window.onclick = function(event) {
    const modal = document.getElementById("projectModal");
    if (event.target === modal) {
        closeModal();
    }
};
