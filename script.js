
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


const courseBanks = {
  "AGR 101": questions,
  "BIO 101": [
    ["The basic unit of life is the",["Cell","Tissue","Organ","System"],0],
    ["The control centre of a cell is the",["Ribosome","Nucleus","Vacuole","Membrane"],1],
    ["Which organelle releases energy during respiration?",["Chloroplast","Mitochondrion","Golgi body","Nucleus"],1],
    ["Photosynthesis mainly occurs in the",["Root","Flower","Leaf","Stem"],2],
    ["Which blood cells transport oxygen?",["White cells","Red cells","Platelets","Plasma"],1],
    ["The human heart has how many chambers?",["Two","Three","Four","Five"],2],
    ["Which kingdom includes mushrooms?",["Animalia","Fungi","Plantae","Protista"],1],
    ["The process by which organisms produce offspring is",["Respiration","Excretion","Reproduction","Nutrition"],2],
    ["Which part of a plant absorbs water?",["Root hairs","Petal","Fruit","Seed coat"],0],
    ["A group of similar cells performing a function is a",["Tissue","Organ","Population","Species"],0]
  ],
  "CHM 101": [
    ["The smallest particle of an element that retains its properties is an",["Atom","Molecule","Ion","Compound"],0],
    ["The chemical symbol for sodium is",["S","So","Na","N"],2],
    ["A solution with pH 7 is",["Acidic","Neutral","Alkaline","Salty"],1],
    ["The atomic number equals the number of",["Neutrons","Protons","Shells","Isotopes"],1],
    ["Which gas supports combustion?",["Nitrogen","Oxygen","Carbon dioxide","Hydrogen"],1],
    ["The formula for water is",["CO2","H2O","O2","NaCl"],1],
    ["A positively charged ion is a",["Anion","Cation","Isotope","Radical"],1],
    ["Which is a noble gas?",["Chlorine","Sodium","Argon","Sulfur"],2],
    ["A covalent bond involves",["Sharing electrons","Transfer of protons","Sharing neutrons","Loss of nuclei"],0],
    ["The mass number is the sum of",["Protons and neutrons","Protons and electrons","Electrons and shells","Neutrons and shells"],0]
  ],
  "PHY 101": [
    ["The SI unit of force is the",["Joule","Watt","Newton","Pascal"],2],
    ["The SI unit of electric current is the",["Volt","Ampere","Ohm","Coulomb"],1],
    ["Speed is defined as",["Distance divided by time","Time divided by distance","Mass times acceleration","Force per area"],0],
    ["The instrument used to measure temperature is a",["Barometer","Thermometer","Ammeter","Voltmeter"],1],
    ["Which is a scalar quantity?",["Velocity","Force","Displacement","Mass"],3],
    ["The acceleration due to gravity near Earth's surface is about",["9.8 m/s²","3 m/s²","20 m/s²"," zero"],0],
    ["The SI unit of work is the",["Watt","Joule","Newton","Metre"],1],
    ["A device that converts electrical energy to light is a",["Lamp","Motor","Generator","Transformer"],0],
    ["The unit of frequency is",["Hertz","Tesla","Ohm","Kelvin"],0],
    ["Newton's first law is also called the law of",["Gravitation","Inertia","Momentum","Action"],1]
  ],
  "MTH 101": [
    ["The value of 7 × 8 is",["54","56","58","64"],1],
    ["The square root of 144 is",["10","11","12","14"],2],
    ["If x + 5 = 12, x equals",["5","6","7","8"],2],
    ["The sum of angles in a triangle is",["90°","180°","270°","360°"],1],
    ["The value of 2³ is",["6","8","9","12"],1],
    ["A prime number has exactly how many positive factors?",["One","Two","Three","Four"],1],
    ["The gradient of y = 3x + 2 is",["2","3","5","-3"],1],
    ["The decimal 0.25 as a fraction is",["1/2","1/3","1/4","3/4"],2],
    ["The perimeter of a square of side 4 cm is",["8 cm","12 cm","16 cm","20 cm"],2],
    ["The mean of 2, 4 and 6 is",["3","4","5","6"],1]
  ],
  "GST 101": [
    ["Communication is the process of",["Exchanging information","Avoiding people","Keeping silent","Memorising numbers"],0],
    ["The receiver is the person who",["Creates noise","Gets the message","Writes the code","Chooses the channel"],1],
    ["Which is a form of non-verbal communication?",["Gesture","Essay","Telephone call","Email"],0],
    ["A library catalogue helps users to",["Locate resources","Cook food","Register voters","Repair books"],0],
    ["Plagiarism means",["Acknowledging sources","Presenting another person's work as one's own","Summarising","Proofreading"],1],
    ["A good study habit includes",["Regular revision","Last-minute cramming only","Skipping lectures","Avoiding notes"],0],
    ["The main purpose of an introduction in an essay is to",["Introduce the topic","List references only","Repeat the conclusion","Give unrelated facts"],0],
    ["Which is a primary source?",["Original interview","Textbook summary","Encyclopedia entry","Review article"],0],
    ["Time management involves",["Planning how time is used","Delaying every task","Ignoring deadlines","Doing no scheduling"],0],
    ["A bibliography is a list of",["Sources consulted","Exam questions","Class attendance","Personal opinions"],0]
  ]
};

// Additional B.Agric 100 Level First Semester courses.
// Practical courses reuse their related theory topics for initial practice.
Object.assign(courseBanks, {
  "GST 103": [
    ["Which library section usually houses books for loan?",["Circulation section","Cafeteria","Laboratory","Registry"],0],
    ["A catalogue helps a library user to",["Locate information resources","Repair computers","Register courses","Print certificates"],0],
    ["ICT stands for",["Information and Communication Technology","Internet Computer Training","Integrated Course Test","Information Control Technique"],0],
    ["Which is a reliable academic information source?",["Peer-reviewed journal","Anonymous rumour","Unverified social post","Advertisement only"],0],
    ["Plagiarism is",["Using another person's work without proper acknowledgement","Reading a textbook","Taking notes","Writing a summary"],0]
  ],
  "BIO 107": courseBanks["BIO 101"],
  "CHM 107": courseBanks["CHM 101"],
  "MTH 105": courseBanks["MTH 101"],
  "PHY 107": courseBanks["PHY 101"],
  "FUOYE-ENT 101": [
    ["An entrepreneur is someone who",["Identifies opportunities and organises a business","Only works for government","Avoids all risks","Never makes decisions"],0],
    ["A business plan is used to",["Guide a business and communicate its goals","Replace all employees","Guarantee profit","Avoid customers"],0],
    ["Market research helps an entrepreneur understand",["Customers and competitors","Only the weather","The school timetable","The national anthem"],0],
    ["Capital in business refers to",["Resources used to start and operate a business","Only the business name","A customer complaint","A sales slogan"],0],
    ["Innovation means",["Introducing a new or improved idea","Repeating errors","Avoiding change","Closing a business"],0]
  ],
  "FUOYE-AGG 101": [
    ["A computer is an electronic device that",["Accepts, processes, stores and outputs data","Only prints paper","Only makes phone calls","Produces electricity"],0],
    ["Which component is commonly called the brain of the computer?",["CPU","Monitor","Keyboard","Mouse"],0],
    ["Which of these is an input device?",["Keyboard","Monitor","Speaker","Projector"],0],
    ["Which application is mainly used for word processing?",["Microsoft Word","Calculator","Paint only","Media Player"],0],
    ["The internet is",["A global network of connected computers","A single computer","A type of printer","An operating system"],0]
  ],
  "COS 101": [
    ["Which of these is an example of an operating system?",["Windows","Microsoft Word","Google Search","PowerPoint"],0],
    ["Which device is used to point and select items on a computer screen?",["Mouse","Speaker","Printer","Scanner"],0],
    ["A strong password should",["Be difficult to guess","Contain only your first name","Be shared publicly","Be the word password"],0],
    ["Which of these is a web browser?",["Google Chrome","Microsoft Excel","Windows Explorer","Calculator"],0],
    ["Data becomes information when it is",["Processed into a meaningful form","Deleted","Hidden","Printed without context"],0]
  ]
});

/* Temporary verification-ready expansion: every listed course has 50 practice items.
   Existing items are reworked into applied prompts with shuffled option order.
   These are practice variants, not verified institutional past questions. */
function buildPracticeVariants(bank, course) {
  const base = bank.map(item => {
    if (Array.isArray(item)) return { q: item[0], o: item[1].slice(), a: item[2] };
    return { q: item.q, o: item.o.slice(), a: item.a };
  });
  if (!base.length) return [];
  const variants = base.slice();
  const frames = [
    "In an applied examination scenario, which option best answers the following?",
    "A lecturer tests the underlying principle in this question. Select the most accurate answer:",
    "Consider the concept carefully and choose the scientifically or academically correct response:",
    "At 100-level university standard, identify the best answer:",
    "Which option correctly applies the concept described here?"
  ];
  let n = 0;
  while (variants.length < 50) {
    const source = base[n % base.length];
    const opts = source.o.map((value, i) => ({value, correct:i===source.a}));
    const shift = (n + 1) % opts.length;
    const rotated = opts.slice(shift).concat(opts.slice(0,shift));
    variants.push({
      q: frames[n % frames.length] + " " + source.q,
      o: rotated.map(x=>x.value),
      a: rotated.findIndex(x=>x.correct)
    });
    n++;
  }
  return variants.slice(0,50);
}
Object.keys(courseBanks).forEach(course => {
  courseBanks[course] = buildPracticeVariants(courseBanks[course], course);
});

let current = 0;
let answers = {};
let timeLeft = 30 * 60;
let timer;
let activeCourse = "AGR 101";
let activeQuestions = courseBanks[activeCourse];

function startPractice(course = "AGR 101") {
  if (!courseBanks[course]) return;
  activeCourse = course;
  activeQuestions = courseBanks[course];
  current = 0;
  answers = {};
  timeLeft = 30 * 60;
  document.getElementById("courses").innerHTML = `
    <h2>${activeCourse} CBT Practice</h2>
    <p>Answer all ${activeQuestions.length} questions. You have 30 minutes.</p>
    <h3 id="timer">30:00</h3>
    <div id="questionArea"></div>
    <div class="exam-controls">
      <button onclick="previousQuestion()">Previous</button>
      <button onclick="nextQuestion()">Next</button>
      <button onclick="submitExam()">Submit Exam</button>
    </div>
    <p id="progress"></p>
    <button onclick="showCourses()">Back to courses</button>`;
  showQuestion();
  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    const display = document.getElementById("timer");
    if (!display) { clearInterval(timer); return; }
    display.textContent = Math.floor(timeLeft / 60) + ":" + String(timeLeft % 60).padStart(2, "0");
    if (timeLeft <= 0) submitExam();
  }, 1000);
}

function showCourses() {
  clearInterval(timer);
  document.getElementById("courses").innerHTML = `
    <h2>Available FUOYE Courses</h2>
    <div class="course-list">
      ${Object.keys(courseBanks).map(course => `<button class="course" onclick="startPractice('${course}')">${course}<small>Start CBT</small></button>`).join("")}
    </div>`;
}

function showQuestion() {
  const q = activeQuestions[current];
  document.getElementById("questionArea").innerHTML = `
    <h3>Question ${current + 1} of ${activeQuestions.length}</h3>
    <p><strong>${q.q || q[0]}</strong></p>
    ${(q.o || q[1]).map((option, i) => `
      <label class="answer-option">
        <input type="radio" name="answer" value="${i}" ${answers[current] === i ? "checked" : ""} onchange="saveAnswer(${i})">
        ${String.fromCharCode(65+i)}. ${option}
      </label>`).join("")}`;
  document.getElementById("progress").textContent = "Answered: " + Object.keys(answers).length + " / " + activeQuestions.length;
}
function saveAnswer(value) { answers[current] = value; showQuestion(); }
function nextQuestion() { if (current < activeQuestions.length - 1) { current++; showQuestion(); } }
function previousQuestion() { if (current > 0) { current--; showQuestion(); } }

function submitExam() {
  clearInterval(timer);
  let score = 0;
  activeQuestions.forEach((q, i) => { if (answers[i] === (q.a ?? q[2])) score++; });
  const total = activeQuestions.length;
  document.getElementById("courses").innerHTML = `
    <h2>${activeCourse} Examination Completed!</h2>
    <h1>${score} / ${total}</h1>
    <p>Your percentage: ${Math.round(score / total * 100)}%</p>
    <p>Correct answers: ${score}</p>
    <p>Wrong or unanswered: ${total - score}</p>
    <button onclick="reviewAnswers()">Review Answers</button>
    <button onclick="showCourses()">Choose another course</button>`;
}

function reviewAnswers() {
  let html = `<h2>${activeCourse} Answer Review</h2>`;
  activeQuestions.forEach((q, i) => {
    const question = q.q || q[0];
    const options = q.o || q[1];
    const correct = q.a ?? q[2];
    const selected = answers[i];
    html += `
      <section class="answer-review">
        <h3>Question ${i + 1}</h3>
        <p><strong>${question}</strong></p>
        <p>Your answer: ${selected === undefined ? "Not answered" : String.fromCharCode(65 + selected) + ". " + options[selected]}</p>
        <p>Correct answer: <strong>${String.fromCharCode(65 + correct)}. ${options[correct]}</strong></p>
        <p>${selected === correct ? "Correct" : "Incorrect"}</p>
      </section>`;
  });
  document.getElementById("courses").innerHTML = html +
    `<button onclick="showCourses()">Back to courses</button>`;
}
