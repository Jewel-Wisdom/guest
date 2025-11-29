var names_of_people = [];

function submit() {
    var GuestName = document.getElementById("name1").value.trim();

    if (GuestName === "") {
        document.getElementById("output").innerHTML = "⚠️ Please enter a valid name.";
        return;
    }

    if (names_of_people.includes(GuestName)) {
        document.getElementById("output").innerHTML =
            "❗ This guest is already in the list.";
        return;
    }

    names_of_people.push(GuestName);

    document.getElementById("output").innerHTML =
        "✅ Guest added: <b>" + GuestName + "</b>";

    document.getElementById("name1").value = "";
}

function showList() {
    if (names_of_people.length === 0) {
        document.getElementById("output").innerHTML = "📭 Guest list is empty!";
        return;
    }

    document.getElementById("output").innerHTML =
        "🧾 Guest List:<br>" + names_of_people.join("<br>");
}

function sortList() {
    if (names_of_people.length === 0) {
        document.getElementById("output").innerHTML = "📭 Nothing to sort!";
        return;
    }

    names_of_people.sort();

    document.getElementById("output").innerHTML =
        "🔤 Sorted List:<br>" + names_of_people.join("<br>");
}

function searchGuest() {
    var nameToSearch = document.getElementById("name1").value.trim();

    if (nameToSearch === "") {
        document.getElementById("output").innerHTML =
            "🔍 Enter a name to search.";
        return;
    }

    if (names_of_people.includes(nameToSearch)) {
        document.getElementById("output").innerHTML =
            "✅ " + nameToSearch + " is in the guest list.";
    } else {
        document.getElementById("output").innerHTML =
            "❌ " + nameToSearch + " is NOT in the guest list.";
    }
}
