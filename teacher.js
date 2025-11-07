function loadUnits() {
  const units = JSON.parse(localStorage.getItem("units") || "{}");
  const select = document.getElementById("unitSelect");
  select.innerHTML = "";
  Object.keys(units).forEach(u => {
    const opt = document.createElement("option");
    opt.value = u;
    opt.textContent = u;
    select.appendChild(opt);
  });
}

function saveUnit() {
  const name = document.getElementById("unitName").value.trim();
  const data = document.getElementById("wordInput").value.trim().split("\n");
  if (!name || data.length === 0) {
    alert("単元名と単語リストを入力してください。");
    return;
  }

  const obj = {};
  data.forEach(line => {
    const [eng, jp] = line.split("=");
    if (eng && jp) obj[jp.trim()] = eng.trim();
  });

  const units = JSON.parse(localStorage.getItem("units") || "{}");
  units[name] = obj;
  localStorage.setItem("units", JSON.stringify(units));

  alert(`単元「${name}」を保存しました！`);
  document.getElementById("unitName").value = "";
  document.getElementById("wordInput").value = "";
  loadUnits();
}

function deleteUnit() {
  const select = document.getElementById("unitSelect");
  const name = select.value;
  if (!name) return alert("削除する単元を選んでください。");
  if (!confirm(`「${name}」を削除しますか？`)) return;
  const units = JSON.parse(localStorage.getItem("units") || "{}");
  delete units[name];
  localStorage.setItem("units", JSON.stringify(units));
  loadUnits();
}

function goToStudent() {
  window.location.href = "student.html";
}

loadUnits();