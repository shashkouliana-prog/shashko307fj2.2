let count = 0;            
const list = $("#todo-list");


function addItem(text) {
  let inputValue = (typeof text === "string") ? text : $("#item-input").val().trim();
  if (inputValue === "") return;

  const id = count;
  const li = $("<li></li>").attr("id", "todo-" + id).hide();   

  const checkbox = $("<input>").attr("type", "checkbox").addClass("track-checkbox");
  checkbox.change(function () {
    li.toggleClass("done", this.checked);  
    updateCounts();
  });

  const span = $("<span></span>").addClass("text").text(inputValue);

  const delButton = $("<button></button>").attr("id", id).text("delete me");
  delButton.click(deleteToDo.bind(this, id));                

  li.append(checkbox, span, delButton);
  list.append(li);
  li.fadeIn(400);                                            

  $("#item-input").val("");
  count++;
  updateCounts();
}

// Видалення з анімацією 
function deleteToDo(j) {
  $("#todo-" + j).slideUp(300, function () {                   
    $(this).remove();                                        
    updateCounts();
  });
}

// Підрахунок відмічених 
function updateCounts() {
  $("#tracked").text($(".track-checkbox:checked").length);
}


$(function () {

  $("#item-input").on("keypress", function (e) {
    if (e.key === "Enter") addItem();
  });

  // Показати/сховати список
  $("#toggle-btn").on("click", function () {
    list.slideToggle(400);
  });


  $("#load-btn").on("click", function () {
    $("#status").text("");
    $.ajax({
      url: "https://jsonplaceholder.typicode.com/todos",
      method: "GET",
      data: { _limit: 5 },
      dataType: "json",
      success: function (data) {
        data.forEach(function (item) {
          addItem(item.title);
        });
      },
      error: function (xhr, status, error) {
        $("#status").text("Помилка запиту: " + status);
      }
    });
  });
});