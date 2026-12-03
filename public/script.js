const memo = JSON.parse(localStorage.getItem("memo")) || [];
let current = null;
const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

document.getElementById("favorite").onclick = function () {
  if (!current) {
    document.getElementById("result").textContent= "先にレシピを選んでください。";
    return;
  }
  const same = favorites.filter((f)=> f.name === current.name);
  if (same.length > 0) {
    document.getElementById("result").textContent= "すでにお気に入りに登録されています。";
    return;
  }
  document.getElementById("result").textContent= "";
  favorites.push(current);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  showFavorites(current);
};
function add() {
  const item = document.getElementById("item").value;

  if (item === "") {
    return;
  }
  memo.push(item);
  localStorage.setItem("memo", JSON.stringify(memo));

  document.getElementById("item").value = "";

  showItem(item);
}

document.getElementById("add").onclick = add;
document.getElementById("item").onkeydown = function (e) {
  //Add ingredient with Enter key
  if (e.key === "Enter" && !e.isComposing) {
    add();
  }
};

for (const x of memo) {
  showItem(x);
}
for (const f of favorites) {
  showFavorites(f);
}
async function ask() {
  if (memo.length === 0) {
    document.getElementById("result").textContent = "食材を入れてください！";
    return;
  }

  document.getElementById("result").textContent = "レシピを考え中";
  const res = await fetch("/api/recipe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      things: memo,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    document.getElementById("result").textContent = "エラー: " + data.error;
    return;
  }
  document.getElementById("result").textContent = "";
  document.getElementById("recipes").textContent = "";
  document.getElementById("steps").textContent = "";
  current = null;
  for (const r of data.recipes) {
    const li = document.createElement("li");
    li.textContent = r.name;
    li.onclick = function () {
      document
        .querySelector("#recipes li.selected")
        ?.classList.remove("selected");
      li.classList.add("selected");
      showSteps(r.name);
    };
    document.getElementById("recipes").appendChild(li);
  }
}

document.getElementById("search").onclick = ask;

async function showSteps(dish) {
  document.getElementById("result").textContent = "レシピの手順を探してます。";

  const res = await fetch("/api/steps", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dish, things: memo }),
  });

  const data = await res.json();
  if (!res.ok) {
    document.getElementById("result").textContent =
      "手順を取得できませんでした:" + data.error;
    return;
  }
  current = { name: dish, steps: data.steps };
  renderSteps(data.steps);
  document.getElementById("result").textContent = "";
}

function showItem(item) {
  const li = document.createElement("li");
  li.textContent = item;

  const del = document.createElement("button");
  del.textContent = "削除";
  del.onclick = function () {
    li.remove();
    const i = memo.indexOf(item);

    memo.splice(i, 1);
    localStorage.setItem("memo", JSON.stringify(memo));
  };
  li.appendChild(del);

  document.getElementById("list").appendChild(li);
}

function renderSteps(steps) {
  document.getElementById("steps").textContent = "";
  for (const s of steps) {
    const li = document.createElement("li");
    li.textContent = s;
    document.getElementById("steps").appendChild(li);
  }
}

function showFavorites(fav) {
  const li = document.createElement("li");
  li.textContent = fav.name;
  li.onclick = function () {
    renderSteps(fav.steps);
  };

  const del = document.createElement("button");
  del.textContent = "削除";
  del.onclick = function (e) {
    e.stopPropagation();
    li.remove();
    const i = favorites.indexOf(fav);
    document.getElementById("steps").textContent = "";

    favorites.splice(i, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));
  };
  li.appendChild(del);

  document.getElementById("favorites").appendChild(li);
}
