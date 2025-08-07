var loginBtn=document.getElementById("loginBtn")
var emailInput=document.getElementById("email")
var passowrdInput=document.getElementById("password")

var alluser=[]

  if (localStorage.getItem("alluser")!=null){
    alluser=JSON.parse(localStorage.getItem("alluser"))
  }

  console.log(alluser)


console.log(emailInput)
console.log(passowrdInput)




   loginBtn.addEventListener("click",function(){

    if (isExist()){
        window.location.href="../home.html"
    }
    else{
        document.querySelector(".text").innerHTML="invalid email or password"
    }
    })


