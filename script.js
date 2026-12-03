// Feature 1: dark mode
function changeTheme() {
  document.body.classList.toggle("dark");
}

// Feature 2: show / hide kingdom details (DOM manipulation)
function showHide(id) {
  var box = document.getElementById(id);
  if (box.style.display == "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}
// Feature 3: load data from XML file and show in table
function loadXML() {
  var table = document.getElementById("orgTable");
  if (table == null) {
    return; // this page has no table
  }
  var status = document.getElementById("xmlStatus");
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "organisms.xml", true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState == 4) {
      var xml = xhr.responseXML;
      if (xml == null || xml.getElementsByTagName("parsererror").length > 0) {
        status.innerHTML = "XML not loaded (use Live Server) or not well-formed";
        return;
      }
      status.innerHTML = "XML is well-formed and loaded successfully";
      var list = xml.getElementsByTagName("organism");
      for (var i = 0; i < list.length; i++) {
        var row = table.insertRow();
        row.insertCell(0).innerHTML = list[i].getElementsByTagName("name")[0].textContent;
        row.insertCell(1).innerHTML = list[i].getElementsByTagName("scientificName")[0].textContent;
        row.insertCell(2).innerHTML = list[i].getElementsByTagName("kingdom")[0].textContent;
        row.insertCell(3).innerHTML = list[i].getElementsByTagName("type")[0].textContent;
      }
    }
  };
  xhr.send();
}
loadXML();

// search in table
function searchTable() {
  var text = document.getElementById("search").value.toLowerCase();
  var rows = document.getElementById("orgTable").rows;
  for (var i = 1; i < rows.length; i++) {
    var rowText = rows[i].innerText.toLowerCase();
    if (rowText.indexOf(text) > -1) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}
// Feature 4: click on nucleus in diagram
function nucleusClick() {
  document.getElementById("diagramInfo").innerHTML = "Nucleus: control centre of the cell, contains DNA.";
  document.getElementById("nucleus").setAttribute("fill", "#ff8a65");
}
// Feature 5: quiz score
function checkQuiz() {
  var answers = ["a", "b", "c", "a", "b"];
  var score = 0;
  for (var i = 1; i <= 5; i++) {
    var options = document.getElementsByName("q" + i);
    var chosen = "";
    for (var j = 0; j < options.length; j++) {
      if (options[j].checked) {
        chosen = options[j].value;
      }
    }
    if (chosen == "") {
      document.getElementById("result").innerHTML = "Please answer all questions!";
      return;
    }
    if (chosen == answers[i - 1]) {
      score++;
    }
  }
  document.getElementById("result").innerHTML = "Your score: " + score + " / 5";
}
// Feature 6: form validation
function validateForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var level = document.getElementById("level").value;
  var msg = document.getElementById("msg").value;
  var ok = true;

  document.getElementById("nameErr").innerHTML = "";
  document.getElementById("emailErr").innerHTML = "";
  document.getElementById("levelErr").innerHTML = "";
  document.getElementById("msgErr").innerHTML = "";
  document.getElementById("formOk").innerHTML = "";

  if (name.length < 3) {
    document.getElementById("nameErr").innerHTML = "Name must be at least 3 characters";
    ok = false;
  }
  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    document.getElementById("emailErr").innerHTML = "Enter a valid email";
    ok = false;
  }
  if (level == "") {
    document.getElementById("levelErr").innerHTML = "Select your class";
    ok = false;
  }
  if (msg.length < 10) {
    document.getElementById("msgErr").innerHTML = "Message must be at least 10 characters";
    ok = false;
  }
  if (ok == true) {
    document.getElementById("formOk").innerHTML = "Thank you! Feedback submitted.";
    document.getElementById("contactForm").reset();
  }
  return false; // page reload nahi hoga
}
