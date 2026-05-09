// 📚 Dataset with 10 subjects
const papers = [
  {id:1,  subject:"DBMS",              course:"BTech", year:2024, file:"https://example.com"},
  {id:2,  subject:"OS",                course:"BTech", year:2023, file:"https://example.com"},
  {id:3,  subject:"Accounting",        course:"BCA",   year:2022, file:"https://example.com"},
  {id:4,  subject:"Machine Learning",  course:"MBA",   year:2024, file:"https://example.com"},
  {id:5,  subject:"Data Structures",   course:"BTech", year:2023, file:"https://example.com"},
  {id:6,  subject:"Computer Networks", course:"BTech", year:2022, file:"https://example.com"},
  {id:7,  subject:"Mathematics",       course:"BCA",   year:2024, file:"https://example.com"},
  {id:8,  subject:"Physics",           course:"BTech", year:2023, file:"https://example.com"},
  {id:9,  subject:"Business Studies",  course:"MBA",   year:2022, file:"https://example.com"},
  {id:10, subject:"Web Technologies",  course:"BCA",   year:2024, file:"https://example.com"},
];

const grid = document.getElementById("grid");

// 📊 Stats animation
function animateStats() {
  document.getElementById("totalPapers").innerText = papers.length;
  document.getElementById("totalSubjects").innerText = new Set(papers.map(p=>p.subject)).size;
  document.getElementById("totalCourses").innerText = new Set(papers.map(p=>p.course)).size;
}

// 📄 Render papers
function render(data){
  grid.innerHTML = "";
  data.forEach(p=>{
    grid.innerHTML += `
      <div class="card">
        <h3>${p.subject}</h3>
        <p>${p.course} | ${p.year}</p>
        <button onclick="openModal('${p.file}')">Preview</button>
      </div>
    `;
  });
}

// 🔍 Filter
function filter(){
  let q = search.value.toLowerCase();
  let y = yearFilter.value;
  let c = courseFilter.value;

  let f = papers.filter(p =>
    (p.subject.toLowerCase().includes(q)) &&
    (y==""||p.year==y) &&
    (c==""||p.course==c)
  );

  render(f);
}

// 📄 Modal
function openModal(file){
  document.getElementById("modal").style.display="block";
  document.getElementById("pdfFrame").src=file;
}

function closeModal(){
  document.getElementById("modal").style.display="none";
}

// 💬 Community chat (frontend only)
function addMessage(){
  let input = document.getElementById("chatText");
  let box = document.getElementById("chatBox");

  if(input.value.trim()){
    box.innerHTML += `<p>👤 ${input.value}</p>`;
    input.value="";
    box.scrollTop = box.scrollHeight;
  }
}

// listeners
search.oninput = filter;
yearFilter.onchange = filter;
courseFilter.onchange = filter;

// init
render(papers);
animateStats();