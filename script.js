const examDate = new Date("2026-11-12T08:10:00");

const motivations = [
  "지금 놀면 수능날 울게 된다.",
  "한 문제 차이가 인생을 갈라놓는다.",
  "네 경쟁자는 지금 공부 중이다.",
  "오늘 미룬 1시간, 수능 날 발목 잡는다.",
  "1점 때문에 대학이 갈린다.",
  "다른 애들은 이미 앞서갔다.",
  "수능장에서는 변명할 시간 없다.",
  "버티는 놈이 이긴다.",
  "책을 덮는 순간, 네 미래도 닫힌다.",
  "끝까지 하는 놈이 결국 웃는다."
];

const subjectsList1 = [
  "생활과 윤리","윤리와 사상","한국지리","세계지리","동아시아사","세계사",
  "경제","정치와 법","사회·문화","물리 I","화학 I","생명과학 I","지구과학 I",
  "물리 II","화학 II","생명과학 II","지구과학 II","성공적인 직업생활","농업 기초 기술",
  "공업 일반","상업 경제","수산·해운","인간 발달"
];

const subjectsList2 = [
  "독일어 I","프랑스어 I","스페인어 I","중국어 I","일본어 I","러시아어 I","아랍어 I","베트남어 I","한문 I"
];

// 셀렉트 초기화
function initSelects(){
  const s1 = document.getElementById("subject1");
  const s2 = document.getElementById("subject2");
  const s3 = document.getElementById("subject3");

  subjectsList1.forEach(sub => { 
    let o=document.createElement("option"); o.text=sub; 
    s1.add(o.cloneNode(true)); 
    s2.add(o.cloneNode(true)); 
  });
  subjectsList2.forEach(sub => { let o=document.createElement("option"); o.text=sub; s3.add(o); });

  // 저장된 값 로드
  s1.value = localStorage.getItem("subject1") || "사회·문화";
  s2.value = localStorage.getItem("subject2") || "지구과학 I";
  s3.value = localStorage.getItem("subject3") || "일본어 I";
}

function saveSubjects(){
  localStorage.setItem("subject1", document.getElementById("subject1").value);
  localStorage.setItem("subject2", document.getElementById("subject2").value);
  localStorage.setItem("subject3", document.getElementById("subject3").value);
  alert("과목이 저장되었습니다.");
}

function pad(n){ return n.toString().padStart(2,'0'); }

function getExamSchedule(subjects){
  return [
    { start:"08:40:00", end:"10:00:00", name:"1교시 국어 영역" },
    { start:"10:30:00", end:"12:10:00", name:"2교시 수학 영역" },
    { start:"13:10:00", end:"14:20:00", name:"3교시 영어 영역" },
    { start:"14:50:00", end:"15:20:00", name:"4교시 한국사" },
    { start:"15:20:00", end:"15:42:00", name:`탐구1 (${subjects.s1})` },
    { start:"15:45:00", end:"16:07:00", name:`탐구2 (${subjects.s2})` },
    { start:"17:05:00", end:"17:45:00", name:`제2외국어/한문 (${subjects.s3})` }
  ];
}

function getTimeInMinutes(hms){ const [h,m,s]=hms.split(":").map(Number); return h*60+m+s/60; }

function updateTimers(){
  const subjects = {
    s1: localStorage.getItem("subject1") || "사회·문화",
    s2: localStorage.getItem("subject2") || "지구과학 I",
    s3: localStorage.getItem("subject3") || "일본어 I"
  };
  const examSchedule = getExamSchedule(subjects);
  const now = new Date();
  document.getElementById("currentTime").innerText = now.toLocaleString("ko-KR");

  // D-day
  const diff = examDate - now;
  if(diff>0){
    const days = Math.floor(diff/(1000*60*60*24));
    const hours = Math.floor((diff/(1000*60*60))%24);
    const mins = Math.floor((diff/(1000*60))%60);
    const secs = Math.floor((diff/1000)%60);
    document.getElementById("countdown").innerText=`수능까지 D-${days} (${pad(hours)}:${pad(mins)}:${pad(secs)})`;
  }else{
    document.getElementById("countdown").innerText="수능 시작!";
  }

  // 현재 교시
  const nowMinutes = now.getHours()*60 + now.getMinutes() + now.getSeconds()/60;
  let currentSession = null;
  for(let s of examSchedule){
    const startMinutes=getTimeInMinutes(s.start);
    const endMinutes=getTimeInMinutes(s.end);
    if(nowMinutes>=startMinutes && nowMinutes<=endMinutes){ currentSession=s; break; }
  }

  if(currentSession){
    document.getElementById("examStatus").innerText=`지금은 ${currentSession.name} ⏳`;
    const left=(getTimeInMinutes(currentSession.end)*60)-(now.getHours()*3600+now.getMinutes()*60+now.getSeconds());
    const mins=Math.floor(left/60);
    const secs=Math.floor(left%60);
    document.getElementById("sessionTimer").innerText=`${mins}분 ${secs}초 남음`;
  }else{
    document.getElementById("examStatus").innerText="오늘도 수능을 준비하는 시간입니다 💪";
    document.getElementById("sessionTimer").innerText="";
  }

  // 동기부여 항상 표시
  document.getElementById("motivation").innerText = motivations[Math.floor(Math.random()*motivations.length)];
}

// 초기화
initSelects();
updateTimers();
setInterval(updateTimers,1000);
