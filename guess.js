    
    var guessnumber=document.getElementById("guessnumber")
    var result=document.getElementById("result")
    var score=document.getElementById("score")
    var totalscore=10
    var randomnumber=Math.floor(Math.random()*10)+1

    function check()
    {
        var enterednumber=guessnumber.value
        if(randomnumber==enterednumber)
        {
            result.textContent="You are Right!"
            alert("You WON...")
        }
        else
        {
            totalscore=totalscore-1
            score.textContent="score:"+totalscore
            result.textContent="You are Wrong!"
        }
    }
