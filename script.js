function change(){
	var input=document.getElementById("user-input");
	var list=document.getElementById("namelist");
	var item=document.createElement("li");
	list.textContent=input.value;
	input.value="";
	list.append(item);
}