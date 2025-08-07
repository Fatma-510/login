


var registerBtn=document.getElementById("registerBtn")
var nameInput=document.getElementById("name")
var emailInput=document.getElementById("email")
var passowrdInput=document.getElementById("password")

var alluser=[]


   if (localStorage.getItem("alluser")!=null){
    alluser=JSON.parse(localStorage.getItem("alluser"))
   }

   console.log(alluser)


registerBtn.addEventListener("click",function(){

  register()
  
})




function register(){
  var newUser={
    name:nameInput.value,
    email:emailInput.value,
    password:passowrdInput.value
  }

  if (isExist()){
    document.querySelector(".text").innerHTML="email already exist"
    return
  }
   alluser.push(newUser)
   localStorage.setItem("alluser",JSON.stringify(alluser))
   document.querySelector(".enter").innerHTML="success"
   document.querySelector(".text").innerHTML=""
}






 function isExist(){
  for (let i = 0; i < alluser.length; i++) {

    if (alluser[i].email==emailInput.value){
      return true
    }
   
    
  }

  return false
 }










 