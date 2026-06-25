function addTask(){

    let task = document.getElementById("task").value;

    let emoji = "✨";

    let text = task.toLowerCase();

    if(text.includes("gym")){
        emoji = "🏋️";
    }

    else if(text.includes("water")){
        emoji = "🥤";
    }

    else if(text.includes("book")){
        emoji = "📚";
    }

    else if(text.includes("assignment")){
        emoji = "📝";
    }

    else if(text.includes("walk")){
        emoji = "🚶";
    }

    else if(text.includes("sleep")){
        emoji = "😴";
    }

    else if(text.includes("food")){
        emoji = "🍔";
    }

    else if(text.includes("study")){
        emoji = "📖";

    }
    else if(text.includes("music")){
        emoji = "🎧";

    }
     else if(text.includes("dance")){
        emoji = "💃";

    }
    

    if(task != ""){

        let li = document.createElement("li");

        li.innerHTML = `
        <label>
            <input type="checkbox">
            ${emoji} ${task}
        </label>
        `;

        document.getElementById("list").appendChild(li);

        document.getElementById("task").value = "";
    }

    else{
        alert("Please enter a task");
    }
}