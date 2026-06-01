
let points = 0;
let correctAns = 0;

	function checkAnswer() {

		if (points < 5) {

			let input = Number(document.getElementById("answer").value);
			let messageBox = document.getElementById("message");

			if (input === correctAns) {
				points++;
				messageBox.innerHTML = "Correct!";
				messageBox.style.color = "green";
			} else {
				messageBox.innerHTML = "Wrong! Correct answer is " + correctAns;
				messageBox.style.color = "red";
			}

			document.getElementById("answer").value = "";
			document.getElementById("score").innerHTML = points;

			if (points === 5) {
				document.getElementById("div-questions").style.display = "none";
				document.getElementById("div-success").style.display = "block";
			} else {
				correctAns = generateQuestion();
			}
		}
	}

	function playAgain() {

		points = 0;

		document.getElementById("score").innerHTML = "0";
		document.getElementById("answer").value = "";
		document.getElementById("message").innerHTML = "";

		document.getElementById("div-questions").style.display = "block";
		document.getElementById("div-success").style.display = "none";

		correctAns = generateQuestion();
	}

	function generateQuestion() {
		let operator = ["+", "-", "*", "/"];

		let num1 = Math.floor(Math.random() * 11);
		let num2 = Math.floor(Math.random() * 11);

		let opIndex = Math.floor(Math.random() * operator.length);
		let op = operator[opIndex];

		if (op === "/") {
			if (num2 === 0) {
				num2 = 1;
			}
		}

		let questionText = num1 + " " + op + " " + num2;
		document.getElementById("question").innerHTML = questionText;

		let answer;

		if (op === "+") {
			answer = num1 + num2;
		} else if (op === "-") {
			answer = num1 - num2;
		} else if (op === "*") {
			answer = num1 * num2;
		} else if (op === "/") {
			answer = num1 / num2;
		}

		return answer;
	}

correctAns = generateQuestion();