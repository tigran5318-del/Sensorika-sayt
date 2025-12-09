document.addEventListener("DOMContentLoaded", () => {
    const row = document.querySelector(".row");

    Students.forEach(student => {
        if(student.kurs == "Kompyuter savodxonligi"){
        let col = document.createElement("div");
        col.classList.add("col-md-4", "col-lg-3", "mb-4");

        col.innerHTML = `
            <a href="kurs.html?id=${student.id}" style="text-decoration: none; color: inherit;">
                <div class="card h-100" style="cursor:pointer;">
                    <img src="${student.rasm}" class="card-img-top" alt="${student.fio}">
                    <div class="card-body">
                        <h5 class="card-title">${student.fio}</h5>
                        <p class="card-text">${student.kurs}</p>
                    </div>
                </div>
            </a>
        `;

        row.appendChild(col);
        }
    });
});

function filterStudentsByCourse(courseName) {
    const row = document.querySelector(".row");
    row.innerHTML = '';
    

    const filteredStudents = Students.filter(student => 
        student.kurs.toLowerCase() === courseName.toLowerCase()
    );
    
    if (filteredStudents.length === 0) {
        row.innerHTML = `
            <div class="col-12 text-center py-5">
                <h3>Bu kursda hozirda o'quvchilar yo'q</h3>
            </div>
        `;
        return;
    }
    
    filteredStudents.forEach(student => {
        let col = document.createElement("div");
        col.classList.add("col-md-4", "col-lg-3", "mb-4");
        
        col.innerHTML = `
            <a href="kurs.html?id=${student.id}" style="text-decoration: none; color: inherit;">
                <div class="card h-100" style="cursor:pointer;">
                    <img src="${student.rasm}" class="card-img-top" alt="${student.fio}">
                    <div class="card-body">
                        <h5 class="card-title">${student.fio}</h5>
                        <p class="card-text">${student.kurs}</p>
                    </div>
                </div>
            </a>
        `;
        
        row.appendChild(col);
    });
}


document.addEventListener("DOMContentLoaded", () => {

    const row = document.querySelector(".row");
    
    Students.forEach(student => {
        let col = document.createElement("div");
        col.classList.add("col-md-4", "col-lg-3", "mb-4");
        
        col.innerHTML = `
            <a href="kurs.html?id=${student.id}" style="text-decoration: none; color: inherit;">
                <div class="card h-100" style="cursor:pointer;">
                    <img src="${student.rasm}" class="card-img-top" alt="${student.fio}">
                    <div class="card-body">
                        <h5 class="card-title">${student.fio}</h5>
                        <p class="card-text">${student.kurs}</p>
                    </div>
                </div>
            </a>
        `;
        
        row.appendChild(col);
    });
    
    const menuItem = document.querySelector('a.nav-link:contains("Kompyuter savodxonligi")');
    if (menuItem) {
        menuItem.addEventListener('click', function(e) {
            e.preventDefault();
            filterStudentsByCourse("Kompyuter savodxonligi");

            const title = document.querySelector('.sect-title');
            if (title) {
                title.textContent = "Kompyuter savodxonligi kursi o'quvchilari";
            }
        });
    }
});