
const questions = [
  {q:"What is agriculture?",o:["Growing crops and rearing animals","Building houses","Mining minerals","Making clothes"],a:0},
  {q:"Which of these is a farm animal?",o:["Lion","Goat","Tiger","Snake"],a:1},
  {q:"Which tool is used for clearing farmland?",o:["Cutlass","Spoon","Plate","Cup"],a:0},
  {q:"What is the rearing of fish called?",o:["Poultry","Apiculture","Aquaculture","Horticulture"],a:2},
  {q:"Which soil is best for many crops?",o:["Pure gravel","Loamy soil","Rock","Concrete"],a:1},
  {q:"What is poultry farming?",o:["Rearing birds","Growing trees","Fishing","Rearing goats"],a:0},
  {q:"Which animal gives us milk?",o:["Dog","Cow","Lion","Rabbit"],a:1},
  {q:"What is irrigation?",o:["Removing weeds","Supplying water to crops","Harvesting crops","Planting seeds"],a:1},
  {q:"Which of these is a cereal crop?",o:["Maize","Orange","Mango","Cassava"],a:0},
  {q:"What is the main function of roots?",o:["Making flowers","Absorbing water and minerals","Producing fruits","Attracting insects"],a:1},
  {q:"Which crop is a legume?",o:["Rice","Beans","Yam","Maize"],a:1},
  {q:"What is weeding?",o:["Removing unwanted plants","Planting seeds","Harvesting fruits","Watering crops"],a:0},
  {q:"Which animal is a ruminant?",o:["Pig","Chicken","Cow","Dog"],a:2},
  {q:"What is the study of insects called?",o:["Botany","Entomology","Zoology","Ecology"],a:1},
  {q:"Which of these is an organic manure?",o:["Plastic","Compost","Glass","Cement"],a:1},
  {q:"What is the young one of a sheep called?",o:["Calf","Kid","Lamb","Chick"],a:2},
  {q:"Which part of a plant produces food?",o:["Root","Leaf","Flower","Stem"],a:1},
  {q:"What is the process of planting seeds called?",o:["Harvesting","Sowing","Threshing","Storage"],a:1},
  {q:"Which animal is kept for egg production?",o:["Layer chicken","Bull","Ram","Goat"],a:0},
  {q:"What is crop rotation?",o:["Growing the same crop forever","Changing crops on a field in sequence","Burning farmland","Removing all crops"],a:1},
  {q:"Which of these is a farm record?",o:["Sales record","Diary of a poet","Movie ticket","Travel passport"],a:0},
  {q:"What is the main purpose of fertilizer?",o:["Improve soil nutrients","Kill farm animals","Dry the soil","Stop rainfall"],a:0},
  {q:"Which tool is used for watering plants?",o:["Watering can","Hammer","Saw","File"],a:0},
  {q:"What is animal husbandry?",o:["Care and management of animals","Building roads","Fishing only","Forest clearing"],a:0},
  {q:"Which of these is a root crop?",o:["Cassava","Maize","Rice","Sorghum"],a:0},
  {q:"What is harvesting?",o:["Collecting mature crops","Planting seeds","Clearing land","Applying manure"],a:0},
  {q:"Which animal is commonly used for draught?",o:["Ox","Cat","Rabbit","Chicken"],a:0},
  {q:"What does a seed need to germinate?",o:["Water, oxygen and suitable temperature","Paint","Oil","Salt only"],a:0},
  {q:"Which of these is a cash crop?",o:["Cocoa","Lawn grass","Wild weed","Moss"],a:0},
  {q:"What is the meaning of APH?",o:["Animal Production and Health","Agricultural Plant History","Animal Public Housing","Applied Physics"],a:0},
  {q:"Which gas do plants absorb during photosynthesis?",o:["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],a:1},
  {q:"Which animal is monogastric?",o:["Cow","Sheep","Pig","Goat"],a:2},
  {q:"What is the young one of a goat called?",o:["Kid","Lamb","Calf","Foal"],a:0},
  {q:"Which of these is a poultry bird?",o:["Turkey","Cow","Sheep","Horse"],a:0},
  {q:"What is a farm implement?",o:["A tool used on a farm","A cooking recipe","A school uniform","A building plan"],a:0},
  {q:"Which nutrient mainly supports plant leaf growth?",o:["Nitrogen","Sand","Salt","Wax"],a:0},
  {q:"What is deforestation?",o:["Planting trees","Removal of forest trees","Watering crops","Rearing animals"],a:1},
  {q:"Which of these is a plantation crop?",o:["Oil palm","Lettuce","Carrot","Spinach"],a:0},
  {q:"What is the main function of a farm fence?",o:["Protect the farm","Make rainfall","Produce fertilizer","Harvest crops"],a:0},
  {q:"Which animal produces wool?",o:["Sheep","Pig","Chicken","Dog"],a:0},
  {q:"What is apiculture?",o:["Bee keeping","Fish farming","Pig farming","Crop harvesting"],a:0},
  {q:"Which of these is a perennial crop?",o:["Oil palm","Maize","Rice","Cowpea"],a:0},
  {q:"What is the purpose of a nursery?",o:["Raising young seedlings","Storing machinery","Keeping cattle","Drying grains"],a:0},
  {q:"Which disease affects poultry?",o:["Newcastle disease","Malaria","Typhoid","Measles"],a:0},
  {q:"What is soil erosion?",o:["Removal of topsoil","Adding manure","Planting crops","Watering plants"],a:0},
  {q:"Which of these is a farm input?",o:["Seeds","Finished textbook","Television","Shoe"],a:0},
  {q:"What is the young one of a horse called?",o:["Foal","Kid","Chick","Lamb"],a:0},
  {q:"Which farming system involves growing crops and rearing animals together?",o:["Mixed farming","Monocropping","Fishing","Forestry"],a:0},
  {q:"What is the main purpose of vaccination in livestock?",o:["Prevent certain diseases","Increase soil fertility","Produce crops","Improve rainfall"],a:0},
  {q:"Which of these is a farm management activity?",o:["Planning and record keeping","Watching films","Playing music","Painting houses"],a:0}
];

let current = 0;
let answers = {};
let timeLeft = 30 * 60;
let timer;

function startPractice() {
  current = 0;
  answers = {};
  timeLeft = 30 * 60;

  document.getElementById("courses").innerHTML = `
    <h2>AGR 101 CBT Examination</h2>
    <p>Answer all 50 questions. You have 30 minutes.</p>
    <h3 id="timer">30:00</h3>
    <div id="questionArea"></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">
      <button onclick="previousQuestion()">Previous</button>
      <button onclick="nextQuestion()">Next</button>
      <button onclick="submitExam()">Submit Exam</button>
    </div>
    <p id="progress"></p>
  `;

  showQuestion();
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    const display = document.getElementById("timer");
    if (!display) return clearInterval(timer);
    display.textContent =
      Math.floor(timeLeft / 60) + ":" +
      String(timeLeft % 60).padStart(2, "0");

    if (timeLeft <= 0) {
      submitExam();
    }
  }, 1000);
}

function showQuestion() {
  const q = questions[current];
  document.getElementById("questionArea").innerHTML = `
    <h3>Question ${current + 1} of ${questions.length}</h3>
    <p><strong>${q.q}</strong></p>
    ${q.o.map((option, i) => `
      <label style="display:block;padding:12px;margin:8px 0;border:1px solid #ccc;border-radius:8px">
        <input type="radio" name="answer" value="${i}"
          ${answers[current] === i ? "checked" : ""}
          onchange="saveAnswer(${i})">
        ${String.fromCharCode(65+i)}. ${option}
      </label>
    `).join("")}
  `;
  document.getElementById("progress").textContent =
    "Answered: " + Object.keys(answers).length + " / 50";
}

function saveAnswer(value) {
  answers[current] = value;
  showQuestion();
}

function nextQuestion() {
  if (current < questions.length - 1) {
    current++;
    showQuestion();
  }
}

function previousQuestion() {
  if (current > 0) {
    current--;
    showQuestion();
  }
}

function submitExam() {
  clearInterval(timer);
  let score = 0;
  questions.forEach((q, i) => {
    if (answers[i] === q.a) score++;
  });

  document.getElementById("courses").innerHTML = `
    <h2>Examination Completed!</h2>
    <h1>${score} / 50</h1>
    <p>Your percentage: ${score * 2}%</p>
    <p>Correct answers: ${score}</p>
    <p>Wrong or unanswered: ${50 - score}</p>
    <button onclick="location.reload()">Return Home</button>
  `;
}
