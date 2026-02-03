
let boxes = document.querySelectorAll(".box");
let turno = true;

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if (turno && box.innerText == ""){
            box.innerText = "😇";
            turno = false;
        }else if(box.innerText ==""){
            box.innerText = "😈";
            turno = true;
        }
        winner()
    })
})

let winningPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

function winner(){
    for( i of winningPattern){
        let value1 = boxes[i[0]].innerText;
        let value2 = boxes[i[1]].innerText;
        let value3 = boxes[i[2]].innerText;
        
        if((value1 != "" && value2) != "" && value3 != ""){
            if((value1 == value2) && (value2 == value3)){
                document.querySelector(".hide").style.visibility = "visible";
                console.log(`Winner is ${value1}`)
                document.querySelector("#msg").innerText = `Congratulation, ${value1} is the Winner.`;
                document.querySelector("#msg").style.visibility = "visible";
                document.querySelector("#new-btn").style.visibility = "visible";
            }
        }
    }
}

document.querySelector("#btn").addEventListener("click",()=>reset());

document.querySelector("#new-btn").addEventListener("click",()=>newGame());

function newGame(){
    reset();
    document.querySelector(".hide").style.visibility = "hidden";
    document.querySelector("#msg").style.visibility = "hidden";
    document.querySelector("#new-btn").style.visibility = "hidden";
}

function reset(){
    boxes.forEach((box)=>{
        box.innerText = "";
    })
}