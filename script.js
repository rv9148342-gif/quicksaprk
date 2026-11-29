const bank={
"C Programming":[
["Which function is the entry point of a C program?",["start()","main()","begin()","run()"],1,"Execution begins in main()."],
["Which symbol ends most C statements?",["; ",":",".",","],0,"A semicolon terminates most C statements."],
["Which data type stores whole numbers?",["float","char","int","double"],2,"int stores integer values."],
["Which header is needed for printf()?",["stdlib.h","stdio.h","string.h","math.h"],1,"printf() is declared in stdio.h."],
["Which operator returns the remainder?",["/","%","*","&"],1,"The modulo operator % returns a remainder."],
["What is the first array index in C?",["1","-1","0","2"],2,"C arrays use zero-based indexing."],
["Which keyword makes a variable read-only?",["static","const","fixed","volatile"],1,"const prevents modification through that name."],
["Which function compares strings?",["strcpy()","strlen()","strcmp()","strcat()"],2,"strcmp() compares two strings."]],
"Java":[
["Which keyword declares a class?",["function","class","define","struct"],1,"Use the class keyword."],
["What is the usual Java entry-point method?",["start()","main()","run()","init()"],1,"The standard entry point is main()."],
["Which type stores true or false?",["int","char","boolean","String"],2,"boolean stores true or false."],
["Which keyword creates an object?",["new","this","void","static"],0,"The new keyword creates an object."],
["Which collection disallows duplicates?",["List","Set","ArrayList","Queue"],1,"A Set stores unique elements."]],
"Python":[
["Which keyword defines a function?",["func","define","def","function"],2,"Python functions use def."],
["Which data type is immutable?",["list","dictionary","set","tuple"],3,"A tuple cannot be changed after creation."],
["Which symbol starts a comment?",["//","#","/*","--"],1,"A Python comment begins with #."],
["What does len() return?",["Length","Type","Address","Index"],0,"len() returns the number of items."],
["Which structure stores key-value pairs?",["list","tuple","dictionary","set"],2,"A dictionary stores key-value pairs."]],
"HTML & CSS":[
["What does HTML stand for?",["Hyper Trainer Marking Language","HyperText Markup Language","HighText Machine Language","HyperText Markdown Language"],1,"HTML means HyperText Markup Language."],
["Which tag creates a hyperlink?",["link","a","href","url"],1,"The anchor tag creates hyperlinks."],
["Which CSS property changes text colour?",["font-style","background","color","text-size"],2,"The color property sets text colour."],
["Which selector targets an id?",[".","#","*","@"],1,"The # selector targets an id."],
["Which CSS layout is one-dimensional?",["Flexbox","Float","Table","Position"],0,"Flexbox lays out items in a row or column."]],
"DBMS":[
["What does DBMS stand for?",["Data Backup Management System","Database Management System","Digital Base Management Service","Database Making Software"],1,"DBMS means Database Management System."],
["Which key uniquely identifies a row?",["Foreign key","Primary key","Duplicate key","Secondary value"],1,"A primary key uniquely identifies a row."],
["Which SQL command retrieves data?",["GET","OPEN","SELECT","FETCH TABLE"],2,"SELECT retrieves records from tables."],
["What does SQL stand for?",["Structured Query Language","Simple Question Language","Sequential Query Logic","Standard Quick Language"],0,"SQL means Structured Query Language."],
["Which normal form removes partial dependency?",["1NF","2NF","3NF","BCNF"],1,"Second Normal Form removes partial dependencies."]]};
let qs=[],chosen=[],index=0,remaining=300,clock=null,student="";
const el=id=>document.getElementById(id);
el("setup").addEventListener("submit",e=>{e.preventDefault();student=el("name").value.trim();let subject=el("subject").value,n=+el("count").value;qs=bank[subject].slice();while(qs.length<n)qs=qs.concat(bank[subject]);qs=qs.slice(0,n);chosen=Array(n).fill(null);index=0;remaining=300;el("quiztitle").textContent=subject+" Quiz";el("result").hidden=true;el("quiz").style.display="block";draw();startClock();el("quiz").scrollIntoView({behavior:"smooth"});});
function draw(){let q=qs[index];el("position").textContent=`Question ${index+1} of ${qs.length}`;el("qnum").textContent=`QUESTION ${String(index+1).padStart(2,"0")}`;el("answered").textContent=chosen.filter(x=>x!==null).length+" answered";el("question").textContent=q[0];el("options").innerHTML="";q[1].forEach((v,i)=>{let l=document.createElement("label");l.className="option"+(chosen[index]===i?" selected":"");let r=document.createElement("input");r.type="radio";r.name="answer";r.checked=chosen[index]===i;r.onchange=()=>{chosen[index]=i;draw()};let s=document.createElement("span");s.textContent=v;l.append(r,s);el("options").append(l)});el("prev").disabled=index===0;el("next").textContent=index===qs.length-1?"Last question":"Next question →";el("feedback").textContent="";}
el("prev").onclick=()=>{if(index>0){index--;draw()}};el("next").onclick=()=>{if(index<qs.length-1){index++;draw()}};
function startClock(){clearInterval(clock);tick();clock=setInterval(()=>{remaining--;tick();if(remaining<=0)finish(true)},1000)}
function tick(){el("time").textContent=String(Math.floor(remaining/60)).padStart(2,"0")+":"+String(remaining%60).padStart(2,"0")}
el("submit").onclick=()=>finish(false);
function finish(auto){if(!qs.length||!el("result").hidden)return;clearInterval(clock);let score=qs.reduce((s,q,i)=>s+(chosen[i]===q[2]?1:0),0),pct=Math.round(score/qs.length*100),subject=el("subject").value;let data=JSON.parse(localStorage.getItem("quizspark")||"[]");data.push({student,subject,score,total:qs.length,pct});data.sort((a,b)=>b.pct-a.pct);localStorage.setItem("quizspark",JSON.stringify(data.slice(0,20)));el("result").innerHTML=`<h3>${auto?"Time is up!":"Test submitted successfully!"}</h3><p><b>${score} / ${qs.length}</b> correct answers (${pct}%).</p><p>${pct>=80?"Excellent work!":pct>=50?"Good effort. Keep practising.":"Keep practising and review the topics again."}</p>`;el("result").hidden=false;leaderboard();el("result").scrollIntoView({behavior:"smooth",block:"nearest"})}
function leaderboard(){let data=JSON.parse(localStorage.getItem("quizspark")||"[]"),body=el("scores");body.innerHTML="";if(!data.length){body.innerHTML='<tr><td colspan="3" class="empty">No attempts yet. Be the first to take a quiz!</td></tr>';return}data.slice(0,10).forEach(a=>{let tr=document.createElement("tr");[a.student,a.subject,`${a.score}/${a.total} (${a.pct}%)`].forEach(v=>{let td=document.createElement("td");td.textContent=v;tr.append(td)});body.append(tr)})}leaderboard();