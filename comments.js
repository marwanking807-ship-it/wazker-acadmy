const modal = document.getElementById("editModal");
const editText = document.getElementById("editCommentText");
const editStars = document.querySelectorAll("#editStars span");
const saveEditBtn = document.getElementById("saveEdit");

let editIndex = null;
let editRating = 0;

// ================= عناصر الصفحة =================
const nameInput = document.getElementById("nameInput");
const commentInput = document.getElementById("commentInput");
const addBtn = document.getElementById("addCommentBtn");
const commentsBox = document.getElementById("commentsBox");
const avgBox = document.getElementById("averageRating");

const stars = document.querySelectorAll("#ratingStars span");

let selectedRating = 0;

// ================= البيانات =================
let comments = JSON.parse(localStorage.getItem("comments")) || [];

// ================= التقييم =================
stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    selectedRating = index + 1;

    stars.forEach((s, i) => {
      s.classList.toggle("active", i < selectedRating);
    });

    // حركة عند 5 نجوم
    const box = document.getElementById("ratingStars");
    box.classList.toggle("five-stars", selectedRating === 5);
  });
});

// ================= إضافة تعليق =================
addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const text = commentInput.value.trim();

  if (!name || !text || selectedRating === 0) {
    alert("من فضلك اكتب الاسم والتعليق واختر التقييم");
    return;
  }

  const newComment = {
    name,
    text,
    rating: selectedRating,
    time: new Date().toLocaleString("ar-EG")
  };

  comments.push(newComment);
  localStorage.setItem("comments", JSON.stringify(comments));

  // تفريغ الحقول
  nameInput.value = "";
  commentInput.value = "";
  selectedRating = 0;
  stars.forEach(s => s.classList.remove("active"));
  document.getElementById("ratingStars").classList.remove("five-stars");

  renderComments();
  updateAverage();

  // ⬇️ النزول لآخر تعليق (مهم للموبايل)
  setTimeout(() => {
    commentsBox.lastElementChild?.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });
  }, 100);
});




// ================= عرض التعليقات =================
function renderComments() {
  commentsBox.innerHTML = "";

  comments.forEach((c, index) => {
    commentsBox.innerHTML += `
      <div class="comment">
        <strong>${c.name}</strong>
        <p>${c.text}</p>
        <small>${c.time}</small>

        <div class="comment-rating">
          ${"★".repeat(c.rating)}${"☆".repeat(5 - c.rating)}
        </div>

        <div class="comment-actions">
          <button onclick="editComment(${index})">تعديل</button>
          <button class="delete" onclick="deleteComment(${index})">حذف</button>
        </div>
      </div>
    `;
  });
}

// ================= حذف =================
function deleteComment(index) {
  if (!confirm("هل تريد حذف التعليق؟")) return;
  comments.splice(index, 1);
  localStorage.setItem("comments", JSON.stringify(comments));
  renderComments();
  updateAverage();
}

// ================= تعديل (جاهز للمودال) =================
function editComment(index) {
  editIndex = index;
  editText.value = comments[index].text;
  editRating = comments[index].rating;

  editStars.forEach((s, i) =>
    s.classList.toggle("active", i < editRating)
  );

  modal.classList.remove("hidden");

  editStars.forEach((star, index) => {
  star.addEventListener("click", () => {
    editRating = index + 1;
    editStars.forEach((s, i) =>
      s.classList.toggle("active", i < editRating)
    );
  });
});

}


// ================= متوسط التقييم =================
function updateAverage() {
  if (comments.length === 0) {
    avgBox.textContent = "";
    return;
  }

  const total = comments.reduce((sum, c) => sum + c.rating, 0);
  const avg = (total / comments.length).toFixed(1);

  avgBox.innerHTML = `⭐ ${avg} من 5 (${comments.length} تقييم)`;
}

// ================= تشغيل =================
renderComments();
updateAverage();

saveEditBtn.addEventListener("click", () => {
  if (!editText.value || editRating === 0) return;

  comments[editIndex].text = editText.value;
  comments[editIndex].rating = editRating;

  localStorage.setItem("comments", JSON.stringify(comments));

  closeModal();
  renderComments();
  updateAverage();
});

function closeModal() {
  modal.classList.add("hidden");

  
}
