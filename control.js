$("#idPub").click(()=>{
    control.pub.visible()
    control.msg.invisible()
    
    control.notf.invisible()
    control.music.invisible()
    control.code.invisible()
    control.newPost.invisible()
  //  control.notf.invisible()
    
})

$("#idMsg").click(()=>{
    control.pub.invisible()
    control.msg.visible()
    
        control.notf.invisible()
    control.music.invisible()
    control.code.invisible()
    control.newPost.invisible()
})
$("#idNotf").click(()=>{
    control.pub.invisible()
    control.msg.invisible()
    
        control.notf.visible()
    control.music.invisible()
    control.code.invisible()
    control.newPost.invisible()
})
$("#idMusic").click(()=>{
    control.pub.invisible()
    control.msg.invisible()
    
        control.notf.invisible()
    control.music.visible()
    control.code.invisible()
    control.newPost.invisible()
})
$("#idCode").click(()=>{
    control.pub.invisible()
control.msg.invisible()
    control.notf.invisible()
 control.music.invisible()
  // control.code.visible()
  control.newPost.visible()

})

//const pubList=$("pub")
const control={
    "msg":{
        "visible":()=>{
         $("#msgList").show(800)
     $(".container").css("background-color","#1E4E5A")
     //    alert("o")
        },
        "invisible":()=>{ 
            $("#msgList").hide(600)
            $(".container").css(
            "background-color","#fff")
      // alert("ola")
        }
    },
     
        "pub":{
        "visible":()=>{
         $("#pubList").show(800)
     //    alert("o")
        },
        "invisible":()=>{ $("#pubList").hide(600)
      //  alert("ola")
        }
    },
           "notf":{
        "visible":()=>{
         $("#notfList").show(800)
     //    alert("o")
        },
        "invisible":()=>{ $("#notfList").hide(600)
      //  alert("ola")
        }
    },
            "music":{
        "visible":()=>{
         $("#musicList").show(800)
     //    alert("o")
        },
        "invisible":()=>{
            $("#musicList").hide(600)
      //  alert("ola")
        }
    },
           "code":{
        "visible":()=>{
         $("#codeList").show(800)
         this.newPost.visible()
     //    alert("o")
        },
        "invisible":()=>{ $("#codeList").hide(600)
      //  alert("ola")
        }
    },
    "newMsg":{
    "visible":(e)=>{
       // alert("nova mensagem: "+ e)
        $("#newMsg").slideDown()
        $(".userListMsg").hide(100)
       $(".container").css( "background-color","#1E4E5A")
       $("#idConta").text(e)
//  control.msg.invisible()
    },
    "invisible":()=>{
             $(".userListMsg").show()
             $("#newMsg").hide()
    }
    },
    "newPost":{
        "visible":()=>{
         $("#idNewPost").show()
        },
        "invisible":()=>{
        $("#idNewPost").slideUp(300)
            
        }
    }
    
    
    
    
    
}

$(".contentView").hide()
control.pub.invisible()
control.msg.visible()
$("#pubList").load("http://localhost:8080/crud/chat%20/herk/pub.php")