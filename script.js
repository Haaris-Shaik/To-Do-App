$(document).ready(()=>{
    id = 1;
    $('#Add').click(()=>{
        newTask = $('#newTask').val();
        $('#allTasksView').append(`
            <div id="task${id++}">
                <input type="checkbox" name="task" class='check'>
                <p class="task-content">${newTask}</p>
                <input type='radio' name='priority' class='priority high'>
                <input type='radio' name='priority' class='priority medium'>
                <input type='radio' name='priority' class='priority low'>
                <button class="delete">Delete</button>
            </div>
            `);
        $('#newTask').val('');
    });

    $(document).on('click','.delete',function(){
        $(this.parentNode).remove();
    });

    $('#clearAll').click(()=>{
        proceed = false;
        cancel = false;
        $('#allTasksView div').remove();
    });

    $(document).on('change','.check',function(){
        currId = this.parentNode.id;
        task = $(`#${currId} p`).text();

        $(this.parentNode).hide(1000);

        $('#finishedTasks').append(`
            <div id="task${currId}">
                <input type="checkbox" name="task" class='finished' checked>
                <p class="task-content">${task}</p>
                <button class="delete">Delete</button>
            </div>
            `);
    });

    $(document).on('change','.finished',function(){
        currId = this.parentNode.id;
        task = $(`#${currId} p`).text();

        $(this.parentNode).hide(1000);

        $('#allTasksView').append(`
            <div id="task${currId}">
                <input type="checkbox" name="task" class='check'>
                <p class="task-content">${task}</p>
                <input type='radio' name='priority' class='priority high'>
                <input type='radio' name='priority' class='priority medium'>
                <input type='radio' name='priority' class='priority low'>
                <button class="delete">Delete</button>
            </div>
            `);
    });

    $(document).on('click','.priority', function(){
        console.log(this.className);
        console.log(this.parentNode.id);

        if(this.className==='priority high') {
            $('#' + this.parentNode.id).css({ backgroundColor: "#FF6961" });
            $('#highPriorityTasks').append(this.parentNode);
        }else if(this.className==='priority medium'){
            $('#'+this.parentNode.id).css({ backgroundColor: "#FFB347" });
            $('#mediumPriorityTasks').append(this.parentNode);
        }else {
            $('#'+this.parentNode.id).css({ backgroundColor: "#FDFD96" });
            $('#lowPriorityTasks').append(this.parentNode);
        }
    })

    $('#finishedTasks-box').css('display','none');

    $('#finishedTasks-btn').on('click',function(){
        $('#finishedTasks-box').toggle('slow');
    })

    $('#category').on('change',function(){
        priority = $(this).val();
        console.log(priority);
        if(priority==='high'){
            $('#highPriorityTasks').css('display','block');
            $('#mediumPriorityTasks').css('display','none');
            $('#lowPriorityTasks').css('display','none');
        }
        else if(priority==='medium'){
            $('#highPriorityTasks').css('display','none');
            $('#mediumPriorityTasks').css('display','block');
            $('#lowPriorityTasks').css('display','none');
        }
        else if(priority==='low'){
            $('#highPriorityTasks').css('display','none');
            $('#mediumPriorityTasks').css('display','none');
            $('#lowPriorityTasks').css('display','block');
        }
        else{
            $('#highPriorityTasks').css('display','block');
            $('#mediumPriorityTasks').css('display','block');
            $('#lowPriorityTasks').css('display','block');
        }
        // $('#highPriorityTasks').filter(function(){
        //     return $(this).val() === 'high';
        // }).css('display','block')

        // $('#mediumPriorityTasks').filter(function(){
        //     return $(this).val() === 'medium';
        // }).css('display','block')

        // $('#lowPriorityTasks').filter(function(){
        //     return $(this).val() === 'low';
        // }).css('display','block')

        // $('#category').filter(function(){
        //     return $(this).val() === 'all';
        // }).css('display','block')

    })
});