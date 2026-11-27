// 功能一：顯示輸入的名字
function showValue() {
    let value = document.getElementById("myInput").value;
    console.log(value);
    document.getElementById("result").textContent = value;
}

// 功能三：判斷時間
function showAgo() {
    let age = document.getElementById("ji394su3").value;
    let message = "";
    if (age >= 23) {
        message = "去睡覺";
    } else {
        message = "玩電腦!!";
    }
    console.log(message);
    document.getElementById("ageResult").textContent = message;
}

// 功能二：產生自我介紹
function generateIntro() {
    let name = document.getElementById("introName").value;
    let hobby = document.getElementById("introHobby").value;
    let birthday = document.getElementById("introBirthday").value;
    let resultText = `我是 ${name}，我的興趣是 ${hobby}，生日是 ${birthday}。`;
    document.getElementById("introResult").textContent = resultText;
}

// 功能四：乘法公式計算
function getMathHistory() {
    try {
        let data = JSON.parse(localStorage.getItem("mathRecords"));
        return Array.isArray(data) ? data : [];
    } catch (e) {
        return [];
    }
}

function calculateMath() {
    let valA = document.getElementById("numA").value;
    let valB = document.getElementById("numB").value;

    if (valA === "" || valB === "") {
        alert("請輸入數字 a 和 b！");
        return;
    }

    let a = Number(valA);
    let b = Number(valB);

    let squareSum = Math.pow(a + b, 2);
    let squareDiff = Math.pow(a - b, 2);
    let sumOfSquares = Math.pow(a, 2) + Math.pow(b, 2);
    let diffOfSquares = Math.pow(a, 2) - Math.pow(b, 2);

    let resultHTML = `
        (a + b)² = ${squareSum} <br>
        (a - b)² = ${squareDiff} <br>
        a² + b² = ${sumOfSquares} <br>
        a² - b² = ${diffOfSquares}
    `;

    document.getElementById("mathResult").innerHTML = resultHTML;

    let record = {
        a: a,
        b: b,
        squareSum: squareSum,
        squareDiff: squareDiff,
        sumOfSquares: sumOfSquares,
        diffOfSquares: diffOfSquares,
        time: new Date().toLocaleTimeString()
    };

    let historyList = getMathHistory();
    historyList.unshift(record);
    localStorage.setItem("mathRecords", JSON.stringify(historyList));

    renderMathHistory();
}

function renderMathHistory() {
    let historyList = getMathHistory();
    let historyDiv = document.getElementById("mathHistory");
    if (!historyDiv) return;

    if (historyList.length === 0) {
        historyDiv.innerHTML = "尚無紀錄";
        return;
    }

    let html = historyList.map((item, index) => `
        <div style="background: #f9f9f9; padding: 10px; margin-bottom: 8px; border-left: 4px solid #007bff; border-radius: 4px;">
            <strong>#${historyList.length - index}</strong> [${item.time}] — 輸入：a = ${item.a}, b = ${item.b}<br>
            (a+b)² = ${item.squareSum} ｜ (a-b)² = ${item.squareDiff} ｜ a²+b² = ${item.sumOfSquares} ｜ a²-b² = ${item.diffOfSquares}
        </div>
    `).join("");

    historyDiv.innerHTML = html;
}

function clearMathHistory() {
    localStorage.removeItem("mathRecords");
    renderMathHistory();
    document.getElementById("mathResult").innerHTML = "";
}

window.addEventListener("DOMContentLoaded", renderMathHistory);
