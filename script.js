let input = document.querySelector(".text");
let add = document.querySelector(".add");
let ullist = document.querySelector(".ullist");

add.addEventListener("click",function(){

    let task = input.value;

    console.log(task);
    if (task === "") {
    alert("Please add a task!");
    return;
    }

    let li = document.createElement("li");

    li.innerText = input.value;

    ullist.appendChild(li);

    input.value = "";
      
    

    let delbtn = document.createElement("button");
    delbtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    
    li.appendChild(delbtn)

     delbtn.addEventListener("click",function(){
    li.remove();
 });
});
 
   