function change(){
	var head=document.getElementById("main-heading");
	console.log("button Clicked");
	if(head.textContent=="Cloud Computing"){
       head.textContent="Hello!javascript";
	   head.style.color="plum";
	   head.style.fontFamily="Roboto";
	}
	else{ 
		head.textContent="Cloud Computing";
        head.style.color="purple";
		head.style.fontFamily="Dancing Script";
	}

}
