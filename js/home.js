var userNmae=localStorage.getItem("name")
document.getElementById("name").innerHTML=userNmae
document.getElementById("close").addEventListener("click",function(){
    window.location.href="../index.html"
})