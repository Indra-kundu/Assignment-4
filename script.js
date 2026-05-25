let InterviewList = [];
let RejectedList = [];
let currenStatus = [];

let availableCount = document.getElementById('available-count');
let totalCount = document.getElementById('Total');
let interviewCount = document.getElementById('Interview');
let rejectCount = document.getElementById('Rejected');

const allBtn = document.getElementById('allBtn');
const interviewBtn = document.getElementById('interviewBtn');
const rejectedBtn = document.getElementById('rejectedBtn');


const allCardSection = document.getElementById('all-card');
const mainContainer = document.querySelector('main');
const filtersection = document.getElementById('filtered-section');

// function calculateCount() {
//     totalCount.innerText = allCardSection.children.length;
//     interviewCount.innerText = InterviewList.length;
//     rejectCount.innerText = RejectedList.length;
// }
function calculateCount() {
    const currentAvailable = allCardSection.children.length;

    if (availableCount) {
        availableCount.innerText = currentAvailable;
    }

    totalCount.innerText = currentAvailable;
    interviewCount.innerText = InterviewList.length;
    rejectCount.innerText = RejectedList.length;
}
calculateCount();

function toggleStyle(id) {
    const activeClassBg = 'bg-[#3B82F6]';
    const activeClassText = 'text-[#FFFFFF]';
    const defaultClassBg = 'bg-[#FFFFFF]';
    const defaultClassText = 'text-[#323B49]';

    allBtn.classList.add(defaultClassBg, defaultClassText);
    interviewBtn.classList.add(defaultClassBg, defaultClassText);
    rejectedBtn.classList.add(defaultClassBg, defaultClassText);


    allBtn.classList.remove(activeClassBg, activeClassText);
    interviewBtn.classList.remove(activeClassBg, activeClassText);
    rejectedBtn.classList.remove(activeClassBg, activeClassText);

    const selected = document.getElementById(id);
    selected.classList.remove(defaultClassBg, defaultClassText);
    selected.classList.add(activeClassBg, activeClassText);

    if (id == 'interviewBtn') {
        currenStatus = "interviewBtn"; // <- Ei line-ti jog korun
        allCardSection.classList.add('hidden');
        filtersection.classList.remove('hidden');
        renderInterviewList();

    }
    else if (id == 'allBtn') {
        currenStatus = "allBtn"; // <- Ei line-ti jog korun
        allCardSection.classList.remove('hidden');
        filtersection.classList.add('hidden');

    }
    else if (id == 'rejectedBtn') {
        currenStatus = "rejectedBtn"; // <- Ei line-ti jog korun
        allCardSection.classList.add('hidden');
        filtersection.classList.remove('hidden');
        renderRejectedList();

    }
}

mainContainer.addEventListener('click', function (event) {
    // console.log(event.target.classList.contains('interview-btn'))
    if (event.target.classList.contains('interview-btn')) {


        const parentNode = event.target.closest('.card');
        const workPlace = parentNode.querySelector('.workPlace').innerText
        const jobName = parentNode.querySelector('.jobName').innerText
        const salary = parentNode.querySelector('.salary').innerText
        const apply = parentNode.querySelector('.apply').innerText
        const note = parentNode.querySelector('.note').innerText
        parentNode.querySelector('.apply').innerText = 'Interview'

        const cardinfo = {
            workPlace,

            jobName,
            salary,
            apply: 'Interview',
            note
        }

        const jobexist = InterviewList.find(iteam => iteam.jobName == cardinfo.jobName)

        if (!jobexist) {
            InterviewList.push(cardinfo);
        }
        RejectedList = RejectedList.filter(iteam => iteam.jobName != cardinfo.jobName)
        if (currenStatus == "rejected-btn") {
            renderRejectedList()
        }
        calculateCount()
    }
    else if (event.target.classList.contains('rejected-btn')) {


        const parentNode = event.target.closest('.card');
        const workPlace = parentNode.querySelector('.workPlace').innerText
        const jobName = parentNode.querySelector('.jobName').innerText
        const salary = parentNode.querySelector('.salary').innerText
        const apply = parentNode.querySelector('.apply').innerText
        const note = parentNode.querySelector('.note').innerText
        parentNode.querySelector('.apply').innerText = 'Rejected'

        const cardinfo = {
            workPlace,

            jobName,
            salary,
            apply: 'Rejected',
            note
        }

        const jobexist = RejectedList.find(iteam => iteam.jobName == cardinfo.jobName)

        if (!jobexist) {
            RejectedList.push(cardinfo);
        }

        InterviewList = InterviewList.filter(iteam => iteam.jobName != cardinfo.jobName)
        if (currenStatus == "interviewBtn") {
            renderInterviewList()

        }
        calculateCount()

    }

    // else if (event.target.classList.contains('delete-btn')) {
    //     const cardNode = event.target.closest('.card');

    //     if (cardNode) {
    //         cardNode.remove();

    //         calculateCount();
    //     }
    // }
    else if (event.target.classList.contains('delete-btn')) {
        const cardNode = event.target.closest('.card');

        if (cardNode) {
            const jobNameText = cardNode.querySelector('.jobName').innerText;

            // InterviewList standard array filter out matching target sequence
            InterviewList = InterviewList.filter(item => item.jobName != jobNameText);

            // RejectedList standard array filter out matching target sequence
            RejectedList = RejectedList.filter(item => item.jobName != jobNameText);

            cardNode.remove();
            calculateCount();

            // Active Tab live UI state update/sync block logic
            if (currenStatus === "interviewBtn") {
                renderInterviewList();
            } else if (currenStatus === "rejectedBtn") {
                renderRejectedList();
            }
        }
    }
})


function renderInterviewList() {
    filtersection.innerHTML = " "

    if (InterviewList.length === 0) {
        filtersection.innerHTML = `
            <div class="flex flex-col items-center justify-center py-16 bg-[#FFFFFF] rounded-xl shadow-xs border border-slate-100 text-center mt-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-16 h-16 text-blue-500 mb-4 opacity-80">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
                <h3 class="text-xl font-bold text-[#002C5C] mb-1">No jobs available</h3>
                <p class="text-slate-400 text-sm">Create standard claim tracker targets response metrics layout.</p>
            </div>`;
        return;
    }

    for (let Interview of InterviewList) {
        console.log(Interview);
        let div = document.createElement('div');
        div.className = 'card flex flex-row justify-between items-start bg-[#FFFFFF] mb-4 p-8 rounded-xl shadow-xs border border-slate-100';
        div.innerHTML = ` <div class="space-y-5 ">
                    <div>
                        <p class="workPlace text-[#002C5C] text-2xl font-bold">${Interview.workPlace}</p>
                        <p class="jobName text-[#323B49]">${Interview.jobName}</p>
                    </div>
                    <div>
                        <p class=" salary text-[#323B49]">${Interview.salary}</p>
                    </div>
                    <div>
                        <p class="apply btn btn-soft btn-secondary">${Interview.apply}</p>
                        <p class="note text-[#323B49]"> ${Interview.note}</p>
                    </div>
                    <div>
                        <button class="interview-btn btn btn-outline btn-success">Interview</button>
                        <button class="rejected-btn btn btn-outline btn-error">Rejected</button>
                    </div>
                </div>
                
                <div>
                    <button class="delete-btn btn btn-circle btn-ghost text-error btn-sm">
                        <i class="fa-regular fa-trash-can text-lg pointer-events-none"></i>
                    </button>
                </div>
                `
        filtersection.appendChild(div)
    }
}

function renderRejectedList() {
    filtersection.innerHTML = " "

    if (RejectedList.length === 0) {
        filtersection.innerHTML = `
            <div class="flex flex-col items-center justify-center py-16 bg-[#FFFFFF] rounded-xl shadow-xs border border-slate-100 text-center mt-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-16 h-16 text-blue-500 mb-4 opacity-80">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
                <h3 class="text-xl font-bold text-[#002C5C] mb-1">No jobs available</h3>
                <p class="text-slate-400 text-sm">Create standard claim tracker targets response metrics layout.</p>
            </div>`;
        return;
    }
    for (let Reject of RejectedList) {
        console.log(Reject);
        let div = document.createElement('div');
        div.className = 'card flex flex-row justify-between items-start bg-[#FFFFFF] mb-4 p-8 rounded-xl shadow-xs border border-slate-100';

        div.innerHTML = ` <div class="space-y-5 ">
                    <div>
                        <p class="workPlace text-[#002C5C] text-2xl font-bold">${Reject.workPlace}</p>
                        <p class="jobName text-[#323B49]">${Reject.jobName}</p>
                    </div>
                    <div>
                        <p class=" salary text-[#323B49]">${Reject.salary}</p>
                    </div>
                    <div>
                        <p class="apply btn btn-soft btn-secondary">${Reject.apply}</p>
                        <p class="note text-[#323B49]"> ${Reject.note}</p>
                    </div>
                    <div>
                        <button class="interview-btn btn btn-outline btn-success">Interview</button>
                        <button class="rejected-btn btn btn-outline btn-error">Rejected</button>
                    </div>
                </div>
                <div>
                    <button class="delete-btn btn btn-circle btn-ghost text-error btn-sm">
                        <i class="fa-regular fa-trash-can text-lg pointer-events-none"></i>
                    </button>
                </div>
                `
        filtersection.appendChild(div)
    }
}