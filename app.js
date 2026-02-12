let goals = JSON.parse(localStorage.getItem("goals")) || [];
let totalCompleted = parseInt(localStorage.getItem("totalCompleted")) || 0;

document.getElementById("totalCompleted").innerText = totalCompleted;

function saveData() {
    localStorage.setItem("goals", JSON.stringify(goals));
    localStorage.setItem("totalCompleted", totalCompleted);
}

function addGoal() {
    let title = document.getElementById("title").value;
    let category = document.getElementById("category").value;
    let type = document.getElementById("type").value;
    let target = parseInt(document.getElementById("target").value) || 0;

    let newGoal = {
        id: Date.now(),
        title,
        category,
        type,
        completed: false,
        progress: 0,
        target
    };

    goals.push(newGoal);
    saveData();
    renderGoals();
}

function updateProgress(id) {
    let goal = goals.find(g => g.id === id);
    goal.progress++;

    if (goal.progress >= goal.target) {
        goal.completed = true;
        totalCompleted++;
        document.getElementById("totalCompleted").innerText = totalCompleted;
        goals = goals.filter(g => g.id !== id);
    }

    saveData();
    renderGoals();
}

function completeGoal(id) {
    totalCompleted++;
    document.getElementById("totalCompleted").innerText = totalCompleted;
    goals = goals.filter(g => g.id !== id);
    saveData();
    renderGoals();
}

function renderGoals() {
    let list = document.getElementById("goalsList");
    list.innerHTML = "";

    goals.forEach(goal => {
        let div = document.createElement("div");
        div.className = "goal";

        if (goal.type === "simple") {
            div.innerHTML = `
                <strong>${goal.title}</strong><br>
                Categoria: ${goal.category}<br>
                <button onclick="completeGoal(${goal.id})">Completa</button>
            `;
        } else {
            div.innerHTML = `
                <strong>${goal.title}</strong><br>
                ${goal.progress}/${goal.target}<br>
                <button onclick="updateProgress(${goal.id})">+1 progresso</button>
            `;
        }

        list.appendChild(div);
    });
}

renderGoals();
