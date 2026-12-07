
document.getElementById("calculateBtn").onclick = () => {

    var studentName = document.getElementById("studentName").value;
    var rollNumber = document.getElementById("rollNumber").value;

    var history = Number(document.getElementById("history").value);
    var geography = Number(document.getElementById("geography").value);
    var mathematics = Number(document.getElementById("mathematics").value);
    var english = Number(document.getElementById("english").value);
    var science = Number(document.getElementById("science").value);
    var bengali = Number(document.getElementById("Bengali").value);

    var result = document.getElementById("result");

    if (studentName.trim() === "" || rollNumber.trim() === "") {
        result.innerHTML = "<b>Please enter Student Name and Roll Number!</b>";
        return;
    }

    var subjects = [
        { name: "History", marks: history },
        { name: "Geography", marks: geography },
        { name: "Mathematics", marks: mathematics },
        { name: "English", marks: english },
        { name: "Science", marks: science },
        { name: "Bengali", marks: bengali }
    ];

    var totalMarks = 0;
    var failCount = 0;

    var bestSubject = subjects[0];
    var lowestSubject = subjects[0];

    for (var i = 0; i < subjects.length; i++) {

        totalMarks = totalMarks + subjects[i].marks;

        if (subjects[i].marks < 40) {
            failCount++;
        }

        if (subjects[i].marks > bestSubject.marks) {
            bestSubject = subjects[i];
        }

        if (subjects[i].marks < lowestSubject.marks) {
            lowestSubject = subjects[i];
        }
    }

    var percentage = (totalMarks / 600) * 100;

    var status;

    if (failCount === 0 && percentage >= 40) {
        status = "PASS";
    } else {
        status = "FAIL";
    }

    var grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    result.innerHTML =
        "<h3>Student Result Card</h3>" +
        "<b>Name:</b> " + studentName + "<br>" +
        "<b>Roll No:</b> " + rollNumber + "<br>" +
        "<b>Total:</b> " + totalMarks + " / 600<br>" +
        "<b>Percentage:</b> " + percentage.toFixed(1) + "%<br>" +
        "<b>Grade:</b> " + grade + "<br>" +
        "<b>Status:</b> " + status + "<br>" +
        "<b>Best Subject:</b> " + bestSubject.name +
        " (" + bestSubject.marks + ")<br>" +
        "<b>Lowest Subject:</b> " + lowestSubject.name +
        " (" + lowestSubject.marks + ")";
};


document.getElementById("resetBtn").onclick = () => {

    var inputs = document.querySelectorAll("input");

    for (var i = 0; i < inputs.length; i++) {
        inputs[i].value = "";
    }

    document.getElementById("result").innerHTML = "";
};