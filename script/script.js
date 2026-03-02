let interviewCall=[];
let rejectedCall=[];

let totalCount=document.getElementById('total');
let totalInterview=document.getElementById('total-interview');
let totalRejected=document.getElementById('total-rejected');

let allCards=document.getElementById('all-cards');

let mainSection=document.querySelector('main');

let allBtn=document.getElementById('all-btn');
let interviewBtn=document.getElementById('interview-btn');
let rejectedBtn=document.getElementById('rejected-btn');
let filterdInterview=document.getElementById('filterd-interview');
let interButton=document.getElementsByClassName('interview-button');

function calculateCount(){
    total.innerText=allCards.children.length;
    totalInterview.innerText=interviewCall.length;
    totalRejected.innerText=totalRejected.length;
}
calculateCount();

function btnClick(id){
    // if(id==='interview-btn'){

    // }
allBtn.classList.remove('bg-black','text-white');
console.log(id);
interviewBtn.classList.remove('bg-black','text-white');
rejectedBtn.classList.remove('bg-black','text-white');

allBtn.classList.add('bg-gray-400','text-black');
interviewBtn.classList.add('bg-gray-400','text-black');
rejectedBtn.classList.add('bg-gray-400','text-black');
// let toggoleBtns=document.querySelectorAll('.toggole-button')
// console.log(toggoleBtns)
// for(let btn of toggoleBtns){
//     btn.classList.add('bg-gray-400','text-black')
// }
let selected=document.getElementById(id);
selected.classList.remove('bg-gray-400','text-black');
selected.classList.add('bg-black',  'text-white');

if(id=='interview-btn'){
    allCards.classList.add('hidden');
    filterdInterview.classList.remove('hidden');
}
if(id=='all-btn'){
    allCards.classList.remove('hidden');
    filterdInterview.classList.add('hidden');
}
}

mainSection.addEventListener('click',function(event){
    console.log(event.target)
    if(event.target.classList.contains('interview-button')){
        let parent=event.target.parentNode.parentNode;

        let companyName=parent.querySelector('.companyName').innerText;
        let skillName=parent.querySelector('.skill').innerText;
        let salaryRange=parent.querySelector('.salary');
        let status=parent.querySelector('.status');
        let jobDescription=parent.querySelector('.jobDescription');

        let cardInfo={
            companyName,
            skillName,
            salaryRange,
            status,
            jobDescription
        }
        let companyExist=interviewCall.find(item=>item.companyName===cardInfo.companyName);
        parent.querySelector('.status').innerText=interButton;
        if(!companyExist){
            interviewCall.push(cardInfo)
            
        }
        console.log(interviewCall)
        renderInterview();
        calculateCount();
    }
})

function renderInterview(){
    filterdInterview.innerHTML=''
    for(let interviews of interviewCall){
        let div=document.createElement('div')
        div.className='flex justify-between border px-4 py-4'
        div.innerHTML=`
         <div>
                    <div>
                        <p class="companyName text-2xl font-bold">Mobile First Crop</p>
                        <p class="skill">React Native Developer</p>
                    </div>
                    <div>
                        <p class="salary py-5">Remote .Full-time .$130,000-$175,000</p>
                        <p class="status bg-gray-300 px-2  w-fit">Not Applied</p>
                        <p class="jobDescription">Build cross-platform mobile applications using React Native. Work on products used by
                            millions of
                            users worldwide.</p>
                    </div>
                    <div class="py-5">
                        <button id="interview-button" class="text-green-400 border px-4 rounded-xl">Interview</button>
                        <button id="rejected-button" class="text-red-400 border px-4 rounded-xl">Rejected</button>
                    </div>
                </div>
                <div>
                    <button id="delete-btn"><i class="fa-regular fa-trash-can"></i></button>
                </div>`
                filterdInterview.appendChild(div)
    }
}