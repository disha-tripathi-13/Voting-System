let btnA=document.querySelector(".btn-a");
let btnB=document.querySelector(".btn-b");

let resetBtn=document.querySelector(".reset-btn");

let votesA=0;
let votesB=0;
btnA.addEventListener("click",()=>{
    votesA++;
    document.querySelector(".vote-a").textContent=votesA;
    update();
});

btnB.addEventListener("click",()=>{
    votesB++;
    document.querySelector(".vote-b").textContent=votesB;
    update();
});

function update(){
    const message=document.querySelector(".winner");
    if(votesA==votesB && votesA!=0 && votesB!=0){
        message.textContent="It's A Tie";
    }

    else if(votesA>votesB){
        message.textContent="Candidate A is leading";
    }

    else if(votesB>votesA){
        message.textContent="Candidate B is leading";
    }
    else{
        message.textContent="No Winner Yet";
    }
}

resetBtn.addEventListener("click",()=>{
    document.querySelector(".vote-a").textContent=0;
    document.querySelector(".vote-b").textContent=0;
    const message=document.querySelector(".winner");
    message.textContent="No Winner Yet";
});

