function result() {
    const stname = document.getElementById('username').value;
    const roll = document.getElementById('rollno').value;

    // fetch subject marks
    const marks = {
        'History' : parseFloat(document.getElementById('hist').value),
        
        'Geography' : parseFloat(document.getElementById('geo').value),

        'English' : parseFloat(document.getElementById('eng').value),

        'Math' : parseFloat(document.getElementById('math').value),

        'Science' : parseFloat(document.getElementById('science').value)
        
    };

    // check null value 
    if(!stname || !roll) {
        alert('Enter name and roll.');
        return;
    }

    for(let sub in marks) {
        if(isNaN(marks[sub]) || marks[sub] <0 || marks[sub] >100){
            alert('Enter valid marks for' + sub + '(0-100)')
            return;
        }
    }

    // marks calculation 
    let total = 0;
    let sub_pass = 0;
    let sub_fail = 0;

    let bestsub = '';
    let highest = -1;
    
    let worstsub = '';
    let lowest = 101;

    let stfailed = false;

    for(let sub in marks) {
        let tmark = marks[sub];
        total += tmark;

        // subject pass or fail count 
        if(tmark >=40){
            sub_pass++;
        }else{
            sub_fail++;
            stfailed = true;
        }
        
        // check subject with highest marks 
        if(tmark> highest){
            highest = tmark;
            bestsub = sub;
        }
        
        // check subject with lowest marks 
        if(tmark <lowest){
            lowest = tmark;
            worstsub = sub;
        }
    }

    const percentage = (total / 500) * 100;

    let grade = '';
    if(percentage>=90){
        grade = 'A+';
    } else if(percentage>=80){
        grade = 'A';
    }else if(percentage>=70){
        grade = 'B';
    }else if(percentage>=60){
        grade = 'C';
    }else if(percentage>=50){
        grade = 'D';
    }else{
        grade = 'F(Low on average mark)';
    }

    let finalsts = 'Pass';
    // let  statusclass = 'pass';

    if(percentage<50 || stfailed) {
        finalsts = 'Fail';
        // statusclass = 'Fail';

        if(stfailed && percentage>=50){
            grade = 'F(Failed one or more subjects)';
        }
    }
        //display result
    const resultOutput = document.getElementById('resultOutput');
    resultOutput.innerHTML = `

    
        <div class="result-item">Student: <span>${stname}</span></div>
        <div class="result-item">Roll: <span> ${roll}</span></div>

        <hr style="margin: 10px;">

        <div class="result_item">history: <span>${marks['History']}</span></div>
        <div class="result_item">Geography: <span>${marks['Geography']}</span></div>
        <div class="result_item">English: <span>${marks['English']}</span></div>
        <div class="result_item">Math: <span>${marks['Math']}</span></div>
        <div class="result_item">Science: <span>${marks['Science']}</span></div>
        
        <hr style="margin: 10px;">
        
        <div class="result_item">Best subject: ${bestsub} (${highest})</div>
        <div class="result_item">Weakest subject: ${worstsub} (${lowest})</div>
        <div class="result_item">Sbjects passed: <span>${sub_pass}</span></div>
        <div class="result_item">Sbjects failed: <span>${sub_fail}</span></div>

        <hr style="padding: 10px;">

        <div class="result_item">Total marks: <span>${total}/500</span></div>
        <div class="result_item">Grade: <span>${grade}</span></div>
        <div class="result_item final">Result Status: <span>${finalsts}</span></div>

    `;

    document.getElementById('resultContainer').classList.remove('hidden');
}

function reset(){
    document.getElementById('username').value = '';
    document.getElementById('rollno').value = '';
    document.getElementById('hist').value = '';
    document.getElementById('geo').value = '';
    document.getElementById('eng').value = '';
    document.getElementById('math').value = '';
    document.getElementById('science').value = '';

    document.getElementById('resultContainer').classList.add('hidden');
    document.getElementById('resultOutput').innerHTML = '';
}