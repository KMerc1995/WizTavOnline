let playerName = "";

function joinGame() {

    playerName = document.getElementById("playerName").value;

    if (playerName === "") {

        alert("Enter a name!");

        return;
    }

    firebase.database().ref("players/" + playerName).set({

        hp: 10,
        mana: 10

    });

}






firebase.database().ref("players").on("value", function(snapshot) {

    let data = snapshot.val();

    let playersDiv = document.getElementById("players");

    playersDiv.innerHTML = "";

    for (let player in data) {

        playersDiv.innerHTML += `

            <div style="
                border:2px solid white;
                margin:20px;
                padding:10px;
            ">

                <h2>${player}</h2>

                <p>☠ HP: ${data[player].hp}</p>

                <p>🧪 Mana: ${data[player].mana}</p>

                <button onclick="damagePlayer('${player}')">
                    Damage
                </button>

                <button onclick="useMana('${player}')">
                    Use Mana
                </button>

            </div>

        `;
    }

});






function damagePlayer(player) {

    firebase.database().ref("players/" + player).once("value", function(snapshot) {

        let hp = snapshot.val().hp;

        hp--;

        if (hp < 0) {

            hp = 0;
        }

        firebase.database().ref("players/" + player).update({

            hp: hp

        });

    });

}






function useMana(player) {

    firebase.database().ref("players/" + player).once("value", function(snapshot) {

        let mana = snapshot.val().mana;

        mana--;

        if (mana < 0) {

            mana = 0;
        }

        firebase.database().ref("players/" + player).update({

            mana: mana

        });

    });

}