
const DragArea = document.querySelector(".AppBody"),
        DragText = DragArea.querySelector("h3"),
        Button = DragArea.querySelector("button"),
        input = DragArea.querySelector("input");
let Myfile; 


Button.onclick = ()=>{  input.click();
}

input.addEventListener("change", function(){
    Myfile = this.files[0];
    DragArea.classList.add("active");
    Showme();
    
});
DragArea.addEventListener("dragover", (event)=>{
    event.preventDefault(); 
    DragArea.classList.add("active");
    DragText.textContent = "Release to Upload File";
});

DragArea.addEventListener("dragleave", ()=>{
    DragArea.classList.remove("active");
    DragText.textContent = "Drag & Drop to Upload File";
});

DragArea.addEventListener("drop", (event)=>{
    event.preventDefault(); 
    Myfile = event.dataTransfer.files[0];
    Showme(); 
    
});

function Showme(){
    let fileType = Myfile.type; 
    let validEx = ["image/jpeg", "image/jpg", "image/png"]; 


    if(validEx.includes(fileType)){
        let fileReader = new FileReader();  
        fileReader.onload = ()=>{
            let imgURL = fileReader.result;
             let imgTag = `<img src="${imgURL}" alt="">`;

            DragArea.innerHTML = imgTag;


}
        fileReader.readAsDataURL(Myfile); 
    
}
    else{
        alert("This is not an Image File");
        DragArea.classList.remove("active");
        DragText.textContent = "Drag & Drop to Upload File";
    }
}

