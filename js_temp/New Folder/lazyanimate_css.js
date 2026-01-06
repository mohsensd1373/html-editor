function reveal() {
  var reveals = document.querySelectorAll(".animate__animated");

  for (var i = 0; i < reveals.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = reveals[i].getBoundingClientRect().top;
    var elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      //reveals[i].classList.add("animate__repeat-1");
	  
	  for (let index = 0; index < reveals[i].classList.length; ++index) {
	  const element = reveals[i].classList[index];
	  if(element.includes("__") && element !="animate__animated"){
		  animarray = element.split("__");
		  if(animarray[0]=="lanimate"){
		  
			  //reveals[i].classList[index]="animate__"+animarray[1];
			  reveals[i].classList.add("animate__"+animarray[1]);
			  }
		  }
	  //console.log(element);
		  }
		  
    } else {
      //reveals[i].classList.remove("animate__repeat-1");
	  for (let index = 0; index < reveals[i].classList.length; ++index) {
	  const element = reveals[i].classList[index];
	  if(element.includes("__") && element !="animate__animated"){
		  animarray = element.split("__");
		  if(animarray[0]=="animate"){
		  //console.log("animate__"+animarray[1]);
			  //reveals[i].classList[index]="lazyanimate"+animarray[1];
			  reveals[i].classList.remove("animate__"+animarray[1]);
			  }
		  }
	  //console.log(element);
		  }
	  
    }
  }
}

window.addEventListener("scroll", reveal);