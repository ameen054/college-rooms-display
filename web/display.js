const roomsDiv = document.getElementById("rooms");
const clockDiv = document.getElementById("clock");

function updateClock() {
  const now = new Date();
  clockDiv.textContent = now.toLocaleString("ar-SA");
}

function formatLecture(lecture) {
  if (!lecture) return "لا توجد";

  return `${lecture.course} - ${lecture.start_time} إلى ${lecture.end_time}`;
}

async function loadRooms() {
  const response = await fetch("/api/display/now");
  const rooms = await response.json();

  roomsDiv.innerHTML = "";

  rooms.forEach(room => {
    const row = document.createElement("div");
    row.className = "row";

    const current = room.current;
    const next = room.next;

    row.innerHTML = `
      <div class="cell room">${room.room}</div>

      <div class="cell">
        ${
          room.status === "busy"
          ? `<span class="status-busy">محاضرة الآن</span>`
          : `<span class="status-free">فاضية</span>`
        }
      </div>

      <div class="cell course">
        ${current ? current.course : `<span class="empty">لا توجد محاضرة الآن</span>`}
      </div>

      <div class="cell">
        ${current ? current.instructor : `<span class="empty">—</span>`}
      </div>

      <div class="cell">
        ${current ? `${current.start_time} - ${current.end_time}` : `<span class="empty">—</span>`}
      </div>

      <div class="cell next">
        ${next ? `${next.course} | ${next.instructor} | ${next.start_time} - ${next.end_time}` : "لا توجد محاضرة قادمة"}
      </div>
    `;

    roomsDiv.appendChild(row);
  });
}

updateClock();
loadRooms();

setInterval(updateClock, 1000);
setInterval(loadRooms, 30000);