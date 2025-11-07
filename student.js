let questions = [];
let current = 0;
let correct = 0;
let mistakes = [];

function loadUnits() {
  const units = JSON.parse(localStorage.getItem("units") || "{}");
  const select = document.getElementById("unitSelect");
  select.innerHTML = "";
  Object.keys(units).forEach(name => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    select.appendChild(opt);
  });
}

function startTest() {
  const name = document.getElementById("unitSelect").value;
  const units = JSON.parse(localStorage.getItem("units") || "{}");
  if (!units[name]) return alert("単元を選んでください。");

  const words = Object.entries(units[name]);
  questions = shuffle(words);
  current = 0;
  correct = 0;
  mistakes = [];

  document.querySelector(".unit-select").style.display = "none";
  document.getElementById("quizArea").style.display = "block";
  showQuestion();
}

function showQuestion() {
  if (current >= questions.length) return finishTest();
  const [jp] = questions[current];
  document.getElementById("question").textContent = `問題 ${current+1}: 「${jp}」を英語で？`;
  document.getElementById("answer").value = "";
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("finishBtn").style.display = "none";
}

function submitAnswer() {
  const ans = document.getElementById("answer").value.trim();
  const [jp, eng] = questions[current];
  const feedback = document.getElementById("feedback");

  if (ans.toLowerCase() === eng.toLowerCase() || ans === "") {
    if (ans === "") {
      feedback.textContent = `(空白回答) 正解は「${eng}」`;
      feedback.className = "incorrect";
      mistakes.push([jp, eng]);
    } else {
      feedback.textContent = "正解！";
      feedback.className = "correct";
      correct++;
    }
  } else {
    feedback.textContent = `不正解… 正解は「${eng}」`;
    feedback.className = "incorrect";
    mistakes.push([jp, eng]);
  }

  document.getElementById("nextBtn").style.display = "inline";
  document.getElementById("finishBtn").style.display = "inline";
}

function nextQuestion() {
  current++;
  showQuestion();
}

function finishTest() {
  document.getElementById("quizArea").style.display = "none";
  document.getElementById("resultArea").style.display = "block";
  document.getElementById("score").textContent = `正解数: ${correct}/${questions.length}`;
}

function reviewMistakes() {
  if (mistakes.length === 0) {
    alert("復習する問題はありません！");
    return;
  }
  questions = shuffle(mistakes);
  current = 0;
  correct = 0;
  mistakes = [];
  document.getElementById("resultArea").style.display = "none";
  document.getElementById("quizArea").style.display = "block";
  showQuestion();
}

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

loadUnits();