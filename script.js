    <script>
      //Function to show game panel
      function startGame() {
        document.getElementById("startPanel").style.display = "none";
        document.getElementById("gamePanel").style.display = "block";
      }

      //Function to return to start panel
      function backToStart() {
        document.getElementById("gamePanel").style.display = "none";
        document.getElementById("startPanel").style.display = "block";
        document.getElementById("user").innerHTML = "";
        document.getElementById("computer").innerHTML = "";
        document.getElementById("result").innerHTML = "";
      }

      // Rock–Paper–Scissors logic
      function play(userChoice) {
        const choices = ["rock", "paper", "scissors"];
        const computerChoice = choices[Math.floor(Math.random() * 3)];

        document.getElementById("user").innerHTML = "You: " + userChoice;
        document.getElementById("computer").innerHTML =
          "Computer: " + computerChoice;

        let result = "";
        if (userChoice === computerChoice) {
          result = "Tie";
        } else if (
          (userChoice === "rock" && computerChoice === "scissors") ||
          (userChoice === "paper" && computerChoice === "rock") ||
          (userChoice === "scissors" && computerChoice === "paper")
        ) {
          result = "You win";
        } else {
          result = "You lose";
        }

        document.getElementById("result").innerHTML = result;
      }
    </script>
