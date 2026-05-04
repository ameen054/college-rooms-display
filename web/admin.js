const periods = {
    1: { start: "08:00", end: "09:40" },
    2: { start: "10:00", end: "11:40" },
    3: { start: "12:30", end: "14:00" }
  };
  
  function loadCourses() {
    fetch("/api/admin/courses")
      .then(res => res.json())
      .then(data => {
        const select = document.getElementById("course_id");
        const list = document.getElementById("coursesList");
  
        select.innerHTML = "";
        list.innerHTML = "";
  
        data.forEach(c => {
          select.innerHTML += `<option value="${c.id}">${c.code} - ${c.name}</option>`;
  
          list.innerHTML += `
            <div class="item">
              ${c.code} - ${c.name}
              <button onclick="deleteCourse(${c.id})">حذف</button>
            </div>
          `;
        });
      });
  }
  
  function addCourse() {
    const code = document.getElementById("course_code").value;
    const name = document.getElementById("course_name").value;
  
    fetch("/api/admin/courses", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ code, name })
    }).then(() => loadCourses());
  }
  
  function deleteCourse(id) {
    fetch("/api/admin/courses/" + id, { method: "DELETE" })
      .then(() => loadCourses());
  }
  
  function loadInstructors() {
    fetch("/api/admin/instructors")
      .then(res => res.json())
      .then(data => {
        const select = document.getElementById("instructor_id");
        const list = document.getElementById("instructorsList");
  
        select.innerHTML = "";
        list.innerHTML = "";
  
        data.forEach(i => {
          select.innerHTML += `<option value="${i.id}">${i.name}</option>`;
  
          list.innerHTML += `
            <div class="item">
              ${i.name}
              <button onclick="deleteInstructor(${i.id})">حذف</button>
            </div>
          `;
        });
      });
  }
  
  function addInstructor() {
    const name = document.getElementById("instructor_name").value;
  
    fetch("/api/admin/instructors", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name })
    }).then(() => loadInstructors());
  }
  
  function deleteInstructor(id) {
    fetch("/api/admin/instructors/" + id, { method: "DELETE" })
      .then(() => loadInstructors());
  }
  
  function addLecture() {
    const day = Number(document.getElementById("day").value);
    const period = periods[document.getElementById("period").value];
  
    const data = {
      room_id: Number(document.getElementById("room_id").value),
      course_id: Number(document.getElementById("course_id").value),
      instructor_id: Number(document.getElementById("instructor_id").value),
      day_of_week: day,
      start_time: period.start,
      end_time: period.end
    };
  
    fetch("/api/admin/add", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(data)
    }).then(() => {
        alert("تمت الإضافة");
        loadLectures();
      });
  }
  const days = {
    0: "الأحد",
    1: "الاثنين",
    2: "الثلاثاء",
    3: "الأربعاء",
    4: "الخميس"
  };
  
  function loadLectures() {
    fetch("/api/admin/list")
      .then(res => res.json())
      .then(data => {
        const table = document.getElementById("lecturesTable");
        table.innerHTML = "";
  
        data.forEach(item => {
          const row = document.createElement("tr");
  
          row.innerHTML = `
            <td>${days[item.day_of_week]}</td>
            <td>${item.room_code}</td>
            <td>${item.course_name}</td>
            <td>${item.instructor_name}</td>
            <td>${item.start_time} - ${item.end_time}</td>
            <td>
              <button onclick="deleteLecture(${item.id})">حذف</button>
            </td>
          `;
  
          table.appendChild(row);
        });
      });
  }
  
  function deleteLecture(id) {
    if (!confirm("هل تريد حذف المحاضرة؟")) return;
  
    fetch("/api/admin/delete/" + id, {
      method: "DELETE"
    })
    .then(() => {
      alert("تم حذف المحاضرة");
      loadLectures();
    });
  }
  loadCourses();
  loadInstructors();
  loadLectures();