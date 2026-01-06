var list_ele = [];
var temp_blok=[];
var setting=[];
var currentitem;
var getitem;
var setitem;
var datajs = {
   'siteurl' : 'http://htmleditor/myeditor/',
  'rtl_lang': true
};
var js_temp=[];
var css_temp=[];
var font_temp=[];
var img_temp=[];
var active_file=[];
var font_this_page=[];
var auto_comp=[];
var css_prop_list=[];
var copyitem;
var current_ui="ui_json/basic.json";
var current_show_ui_list;

// FUNC: load first code | cl"red" اجرای اولیه کد ها
$(document).ready(function() {
load_folder_to_array("js_temp");
load_folder_to_array("css_temp");
load_folder_to_array("font_temp");
load_folder_to_array("img_temp");

show_page("editor");

$.getJSON("css_att.json", function(json) {auto_comp=json;});

$.getJSON("css_att.json", function(json) {
  css_prop_list=json;
  load_css_list();
});


});

// FUNC:disable right click  |
document.addEventListener('contextmenu', event => event.preventDefault());

// FUNC: autocompelted text css  |  cl"#FF8C00"




var name = '';
function chenge_value_input(ele,e,itemappend,complete) {
    var val = $(ele).val();
// console.log(e);
// console.log(e.which);
    if(val == ''  ) {
      $('#'+complete).text('');
      return;
    }

    if (e.which === 32 ) {
      e.preventDefault();
      if(name!=null && name!="" && name.length > 0){
      $(ele).val(name);
      name="";
    }else{
        $(ele).val($(ele).val()+" ");
    }
      $('#'+complete).text('');
      return;
    }

    if (e.which === 13 ) {
      var get_itemappend=$(itemappend).val();
      if(get_itemappend==null){get_itemappend="";}
      if(get_itemappend!=""){
        $(itemappend).val(get_itemappend+" "+"\n"+$(ele).val());

      }else{
          $(itemappend).val(get_itemappend+$(ele).val());
      }

      $(ele).val("")
      return;
    }

    var find = false;
    for (var i = 0; i < auto_comp.length; i++) {
      name = auto_comp[i];
      if(name.indexOf(val) === 0) {
        find = true;
        break;
      } else {
        name = '';
      }
    }

    if(find === true) {
      $('#'+complete).text(name);
    } else {
      $('#'+complete).text('');
    }

}

// FUNC:save_template |
function save_template () {
  var save_array=list_ele.slice(0);
  var filename=$(".filename").val();
  var langhtml=$(".langhtml").val();
  var rootstyle=$(".rootstyle").val();
  var bodycss=$(".bodycss").val();
  var footerjs=$(".footerjs").val();
  var headerjs=$(".headerjs").val();
  var pagename=$(".pagename").val();
  var datae = {
    filename:filename,
    langhtml:langhtml,
    rootstyle:rootstyle,
    bodycss:bodycss,
    footerjs:footerjs,
    headerjs:headerjs,
    pagename:pagename,
    active_file: active_file
  };
  save_array[save_array.length]=datae;
  var myJsonString = JSON.stringify(save_array);
var savefile_name=$(".filename").val();
if(savefile_name==null && savefile_name==""){savefile_name="temp";}
  // Convert the text to BLOB.
const textToBLOB = new Blob([myJsonString], { type: 'text/plain' });
const sFileName = savefile_name+'.jtemp';	   // The file to save the data.

let newLink = document.createElement("a");
newLink.download = sFileName;

if (window.webkitURL != null) {
    newLink.href = window.webkitURL.createObjectURL(textToBLOB);
}
else {
    newLink.href = window.URL.createObjectURL(textToBLOB);
    newLink.style.display = "none";
    document.body.appendChild(newLink);
}

newLink.click();
}
// FUNC: load_template |
function load_template() {
  var reader = new FileReader();
    reader.readAsText(this.files[0], "UTF-8");
    reader.onload = function (evt) {
        //console.log(evt.target.result);
         var newdata_array=JSON.parse(evt.target.result);
         var settingarra=newdata_array[newdata_array.length-1];
         active_file=settingarra["active_file"];
         newdata_array.pop();
         list_ele=newdata_array;
         // console.log(list_ele);
         delete settingarra['active_file']
         setting=settingarra;
         load_setting_data();
         load_list_ele();
         //console.log(newdata_array,active_file,settingarra);
         load_files_to_html();

    }
    reader.onerror = function (evt) {
        console.log("error reading file");
    }

  // [...this.files].forEach(file => {
  //         var div = document.createElement("div");
  //         div.className = "fileList common";
  //         div.textContent = file.name;
  //         userSelectedFiles.appendChild(div);
  //     });

}
// FUNC: panel_set_option | جهت پنل سمت راست
function panel_set_option(option) {

  if (option=="right") {
    $(".right_panel").css("right","0");
    $(".right_panel").css("left","auto");
      console.log(option);
  }
  if (option=="left") {
    $(".right_panel").css("left","0");
    $(".right_panel").css("right","auto");
  }
}

// FUNC:load_setting_data | تنظیم داده ها تنظیمات
function load_setting_data() {
    var key_name=Object.keys(setting);
    var key_value=Object.values(setting);
  for (var i = 0; i < key_name.length; i++) {
    $("."+key_name[i]).val(key_value[i]);
  }
}
// FUNC: openFileDialog |
function openFileDialog (accept, callback) {  // this function must be called from  a user
                                              // activation event (ie an onclick event)

    // Create an input element
    var inputElement = document.createElement("input");

    // Set its type to file
    inputElement.type = "file";

    // Set accept to the file types you want the user to select.
    // Include both the file extension and the mime type
    inputElement.accept = accept;

    // set onchange event to call callback when user has selected file
    inputElement.addEventListener("change", callback)

    // dispatch a click event to open the file dialog
    inputElement.dispatchEvent(new MouseEvent("click"));
}

// FUNC: load_folder_to_array |
function load_folder_to_array(foldername) {
  var data = {
    folder: foldername,
  };
  var retdata=send_action_ret("folder", "get_file_folder", data);
  var ajaxResponse = retdata.responseText;
  var file_list=jQuery.parseJSON(retdata.responseText);
  //console.log((retdata));
  eval(foldername+"=file_list");
}

// FUNC: addblock |
function addblock(num,action) {
  console.log(action);
if(action=="main"){
  // var new_block=temp_blok[num];

var json_st=JSON.stringify(temp_blok[num]);
var json_bl=JSON.parse(json_st);
new_block=json_bl;
if(list_ele.length!=null){
  var count_list=list_ele.length;
}else{
    var count_list=0;
}
// console.log(list_ele.length);

  //new_block["id"]=count_list;
  list_ele[count_list] = new_block;
  list_ele[count_list]["idi"]=count_list;
  //list_ele.push(new_block);
//console.log(JSON.stringify(list_ele));
  load_list_ele();
  new_block=null;
}

if(action=="in"){
addblock_in(num);
}

if(action=="after"){
addblock_after(num);
}

if(action=="before"){
addblock_before(num);
}

Swal.fire(
  'item add',
  'element is add in page !',
  'success'
)
}

// FUNC: addblock_in |
function addblock_in(num) {
  var cur_idlist=currentitem;
  var json_st=JSON.stringify(temp_blok[num]);
  var json_bl=JSON.parse(json_st);
  new_block=json_bl;


  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      //itemselect = itemselect['children'][array_cur_idlist[i]];

      if(i!=array_cur_idlist.length-1){
        action_str=action_str+"['children']"+"["+array_cur_idlist[i]+"]";
      }else{
        action_str=action_str+"['children']";
      }
          //action_str=action_str+"['children']";


      last=array_cur_idlist[i];
    }
console.log((action_str));
      console.log(eval(action_str));
      if(eval(action_str)[last]['children']!== undefined && eval(action_str)[last]['children']!=null){
        var count_list=eval(action_str)[last]['children'].length;
      }else{
          var count_list=0;
          eval(action_str)[last]['children']=[];
      }
      eval(action_str)[last]['children'][count_list] = new_block;
      eval(action_str)[last]['children'][count_list]["idi"]=count_list;



  } else {

  if(list_ele[currentitem]['children'] != null){
    var count_list=list_ele[currentitem]['children'].length;
  }else{
      var count_list=0;
      list_ele[currentitem]['children']=[];
  }

  list_ele[currentitem]['children'][count_list] = new_block;
  list_ele[currentitem]['children'][count_list]["idi"]=count_list;

  }

  load_list_ele();
  new_block=null;
}
// FUNC: addblock_clone |
function addblock_clone() {
  console.log(list_ele);
  var cur_idlist=currentitem;

  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      if(i!=array_cur_idlist.length-1){
        action_str=action_str+"['children']"+"["+array_cur_idlist[i]+"]";
      }else{
        action_str=action_str+"['children']";
      }
      last=array_cur_idlist[i];
    }
    //var new_block =eval(action_str)['children'][last].slice();
      //eval(action_str)['children'].splice(last+1, 0, new_block);
console.log(action_str);
      list_ele2 = JSON.parse(JSON.stringify(eval(action_str)));
      console.log(list_ele2);
      var new_block = list_ele2.slice(last);
      console.log(new_block);
  eval(action_str).splice(last, 0, new_block[0]);
  new_block=null;

      } else {
        list_ele2 = JSON.parse(JSON.stringify(list_ele));
        var new_block = list_ele2.slice(currentitem);
    list_ele.splice(currentitem, 0, new_block[0]);
    new_block=null;
  }

  load_list_ele();
  new_block=null;
}


// FUNC: copy_ele |
function copy_ele() {
  var cur_idlist=currentitem;

  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      if(i!=array_cur_idlist.length-1){
        action_str=action_str+"['children']"+"["+array_cur_idlist[i]+"]";
      }else{
        action_str=action_str+"['children']";
      }
      last=array_cur_idlist[i];
    }
    //var new_block =eval(action_str)['children'][last].slice();
      //eval(action_str)['children'].splice(last+1, 0, new_block);
console.log(action_str);
      list_ele2 = JSON.parse(JSON.stringify(eval(action_str)));
      console.log(list_ele2);
      var new_block = list_ele2.slice(last);
      console.log(new_block);
      copyitem=new_block[0];
  //eval(action_str).splice(last, 0, new_block[0]);
  new_block=null;

      } else {
        list_ele2 = JSON.parse(JSON.stringify(list_ele));
        var new_block = list_ele2.slice(currentitem);
        copyitem=new_block[0];
    //list_ele.splice(currentitem, 0, new_block[0]);
    new_block=null;
  }

  load_list_ele();
  new_block=null;
}

// FUNC:modal_edite_data |
function modal_edite_data() {
  $('.editor_json').css('display','block');
  set_modal_in_center(".editor_json");


var list_ele2;
  var cur_idlist=currentitem;

  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      if(i!=array_cur_idlist.length-1){
        action_str=action_str+"['children']"+"["+array_cur_idlist[i]+"]";
      }else{
        action_str=action_str+"['children']";
      }
      last=array_cur_idlist[i];
    }
    //var new_block =eval(action_str)['children'][last].slice();
      //eval(action_str)['children'].splice(last+1, 0, new_block);
console.log(action_str);
      list_ele2 = (JSON.stringify(eval(action_str), null, 2));
      //$('.editor_json > .json_code').val(list_ele2);
      //json_code.setValue(list_ele2);


      } else {
        list_ele2 = (JSON.stringify(list_ele, null, 2));
        //$('.editor_json > .json_code').val(list_ele2);
        //json_code.setValue(list_ele2);

  }

  if(json_code==null){
    var json_code = CodeMirror.fromTextArea(document.getElementById("json_code"), {
      lineNumbers: true,
      value:list_ele2,
      mode:'javascript',
      theme: 'material-darker'
    });
    json_code.setValue(list_ele2);
    console.log(json_code);
    console.log(json_code.getDoc());
  }



}

// FUNC: save_data_json |
function save_data_json() {
  //$('.editor_json').css('display','block');
var json_code=  $('.editor_json > .json_code').val();
  var cur_idlist=currentitem;

  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      if(i!=array_cur_idlist.length-1){
        action_str=action_str+"['children']"+"["+array_cur_idlist[i]+"]";
      }else{
        action_str=action_str+"['children']";
      }
      last=array_cur_idlist[i];
    }
    //var new_block =eval(action_str)['children'][last].slice();
      //eval(action_str)['children'].splice(last+1, 0, new_block);
console.log(action_str);
      list_ele2 = JSON.parse(JSON.stringify(json_code));
      eval(action_str)=list_ele2;


      } else {
        list_ele2 = JSON.parse(JSON.stringify(json_code));
        list_ele[currentitem]=list_ele2;

  }
}
// FUNC: past_ele |
function past_ele() {
  var cur_idlist=currentitem;

  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      if(i!=array_cur_idlist.length-1){
        action_str=action_str+"['children']"+"["+array_cur_idlist[i]+"]";
      }else{
        action_str=action_str+"['children']";
      }
      last=array_cur_idlist[i];
    }
    //var new_block =eval(action_str)['children'][last].slice();
      //eval(action_str)['children'].splice(last+1, 0, new_block);
console.log(action_str);
if(copyitem!=null){
  eval(action_str).splice(last, 0, copyitem);
}


      } else {
        if(copyitem!=null){
    list_ele.splice(currentitem, 0, copyitem);
}

  }

  load_list_ele();
  new_block=null;
}

// FUNC: addatt |
function addatt() {
  console.log(list_ele);
  var cur_idlist=currentitem;

  Swal.fire({
  title: 'name of attributes',
  input: 'text',
  inputAttributes: {
    autocapitalize: 'off'
  },
  showCancelButton: true,
  confirmButtonText: 'ok',
  showLoaderOnConfirm: true,
  preConfirm: (nameatt) => {
//console.log(nameatt);

if (cur_idlist.indexOf("-") >= 0) {
  var array_cur_idlist = cur_idlist.split('-');
  var itemselect = list_ele[array_cur_idlist[0]];
  var action_str='list_ele['+array_cur_idlist[0]+']';
  var last;
  for (var i = 1; i < array_cur_idlist.length; i++) {
    if(i!=array_cur_idlist.length-1){
      action_str=action_str+"['children']"+"["+array_cur_idlist[i]+"]";
    }else{
      action_str=action_str+"['children']";
    }

    last=array_cur_idlist[i];
  }
  //console.log((action_str));
  //console.log(eval(action_str));
  if(eval(action_str)[last]['attr'] !== undefined && eval(action_str)[last]['attr'] !=null &&  eval(action_str)[last]['attr'].length > 0){
  eval(action_str)[last]['attr'][nameatt]="";
}else{
  if(eval(action_str)[last]['attr'] !== undefined){
    var new_att=[];
    new_att[nameatt]="";
    Object.assign(eval(action_str)[last]['attr'],new_att);
  }else{
    eval(action_str)[last]['attr']=[];
    var new_att=[];
    new_att[nameatt]="";
    Object.assign(eval(action_str)[last]['attr'],new_att);
  }

  //list_ele[currentitem]['attr'][nameatt]="";
}

  } else {
    if(list_ele[currentitem]['attr'] !=null &&  list_ele[currentitem]['attr'].length > 0){
    list_ele[currentitem]['attr'][nameatt]="";
  }else{
    if(list_ele[currentitem]['attr'] !== undefined){
      var new_att=[];
      new_att[nameatt]="";
      Object.assign(list_ele[currentitem]['attr'],new_att);
    }else{
      list_ele[currentitem]['attr']=[];
      var new_att=[];
      new_att[nameatt]="";
      Object.assign(list_ele[currentitem]['attr'],new_att);
    }

    //list_ele[currentitem]['attr'][nameatt]="";
  }

    //console.log(list_ele[currentitem]);
  }
  load_list_ele();
  modal_edite_item();
  new_block=null;
  return nameatt;
  },
  allowOutsideClick: () => !Swal.isLoading()
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: `${result.value}'added`
    })
  }
})


}




// FUNC: addblock_after |
function addblock_after(num) {
  var cur_idlist=currentitem;
  var json_st=JSON.stringify(temp_blok[num]);
  var json_bl=JSON.parse(json_st);
  new_block=json_bl;
  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      action_str=action_str;
      last=array_cur_idlist[i];
    }
      eval(action_str)['children'].splice(last+1, 0, new_block);

      } else {
    list_ele.splice(currentitem+1, 0, new_block);
  }

  load_list_ele();
  new_block=null;
}

// FUNC: make_html |
function make_html() {
  var gethtmlcode=$(".convert_html_to_json > .htmlcode").val();
  var json_convert=($(gethtmlcode).toArray());
  var object_convert=convert_array_to_json(json_convert);
  object_convert = object_convert.slice(0, -1);
  object_convert = object_convert.substring(1);

  var cur_idlist="0";
  // var json_st=JSON.stringify(json_text);
  var json_bl=JSON.parse(object_convert);
  new_block=json_bl;
  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      action_str=action_str;
      last=array_cur_idlist[i];
    }
      eval(action_str)['children'].splice(last+1, 0, new_block);

      } else {
    list_ele.splice(0+1, 0, new_block);
    console.log(list_ele);
  }

  load_list_ele();
  new_block=null;
}

// FUNC: addblock_before |
function addblock_before(num) {
  var cur_idlist=currentitem;
  var json_st=JSON.stringify(temp_blok[num]);
  var json_bl=JSON.parse(json_st);
  new_block=json_bl;
  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      action_str=action_str;
      last=array_cur_idlist[i];
    }
      eval(action_str)['children'].splice(last-1, 0, new_block);

      } else {
    list_ele.splice(currentitem-1, 0, new_block);
  }

  load_list_ele();
  new_block=null;
}
// FUNC: load_list_ele | cl"#9932CC"
function load_list_ele() {
var css_string =make_style_file_form_inline(list_ele);
$("#reloadeditor").html(css_string);
  $(".editor").html("");
  var bodycss=$(".bodycss").val();
  var rootstyle=$(".rootstyle").val();
  $(".editor").attr("style",bodycss);
  $("#editorstyle").html(rootstyle);
  $(".editor").append(make_ele_html(list_ele));
  get_all_layers();
  // FUNC: disable a link  |
  $("a").click(function(){
          return false;
  });
  // document.getElementById("editor").contentDocument.location.reload(true);
}

// FUNC:move_object_to_up |
function move_object_to_up() {
var cur_idlist=currentitem;
if (cur_idlist.indexOf("-") >= 0) {
  var array_cur_idlist = cur_idlist.split('-');
  var itemselect = list_ele[array_cur_idlist[0]];
  var action_str='list_ele['+array_cur_idlist[0]+']';
  var last;
  for (var i = 1; i < array_cur_idlist.length; i++) {
    //itemselect = itemselect['children'][array_cur_idlist[i]];

    if(i!=array_cur_idlist.length-1){
        action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
    }else{
        action_str=action_str+"['children']";
    }

    last=array_cur_idlist[i];
  }
    if (parseInt(last) < eval(action_str).length && parseInt(last)+1 != eval(action_str).length) {
      var el = eval(action_str)[last];
      eval(action_str)[last] = eval(action_str)[parseInt(last) + 1];
      eval(action_str)[parseInt(last) + 1] = el;
      cur_idlist = cur_idlist.substring(0, cur_idlist.length - 1);
      currentitem=cur_idlist+(parseInt(last) + 1).toString();
    }

} else {
if (parseInt(currentitem) < list_ele.length && parseInt(currentitem)+1 != list_ele.length) {
  var el = list_ele[currentitem];
  list_ele[currentitem] = list_ele[parseInt(currentitem) + 1];
  list_ele[parseInt(currentitem) + 1] = el;
  currentitem=(parseInt(currentitem) + 1).toString();
}

}

load_list_ele();
}

// FUNC:move_object_to_up |
function move_object_to_down() {
  console.log(currentitem);
var cur_idlist=currentitem;
if (cur_idlist.indexOf("-") >= 0) {
  var array_cur_idlist = cur_idlist.split('-');
  var itemselect = list_ele[array_cur_idlist[0]];
  var action_str='list_ele['+array_cur_idlist[0]+']';
  var last;
  for (var i = 1; i < array_cur_idlist.length; i++) {
    //itemselect = itemselect['children'][array_cur_idlist[i]];

    if(i!=array_cur_idlist.length-1){
        action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
    }else{
        action_str=action_str+"['children']";
    }

    last=array_cur_idlist[i];
  }
  if (parseInt(last) > -1 && parseInt(last)-1 != -1) {
    var el = eval(action_str)[last];
    eval(action_str)[last] = eval(action_str)[parseInt(last) - 1];
    eval(action_str)[parseInt(last) - 1] = el;
    cur_idlist = cur_idlist.substring(0, cur_idlist.length - 1);
    currentitem=cur_idlist+(parseInt(last) - 1).toString();
  }

} else {
  if (parseInt(currentitem) > -1 && parseInt(currentitem)-1 != -1) {
    var el = list_ele[currentitem];
    list_ele[currentitem] = list_ele[parseInt(currentitem) - 1];
    list_ele[parseInt(currentitem) - 1] = el;
    currentitem=(parseInt(currentitem) - 1).toString();
  }


}

load_list_ele();
}


//
// FUNC: setthis_value_unchange || this_value_unchange  |
var lastvlue;
function setthis_value_unchange(ele) {
  lastvlue=ele.value;
  ele.value="";
}
function this_value_unchange(ele) {
  if(ele.value==null || ele.value==""){
    ele.value=lastvlue;
  }
}


function color_name_to_rgb(str) { // java String#hashCode
  d = document.createElement("div");
  d.style.color = str;
  document.body.appendChild(d);
  //Color in RGB
  return window.getComputedStyle(d).color;
}

function intToRGB(i){
    var c = (i & 0x00FFFFFF)
        .toString(16)
        .toUpperCase();

    return "00000".substring(0, 6 - c.length) + c;
}
function rgb2hex(rgb) {
    rgb = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
    function hex(x) {
        return ("0" + parseInt(x).toString(16)).slice(-2);
    }
    return "#" + hex(rgb[1]) + hex(rgb[2]) + hex(rgb[3]);
}
// FUNC: accordion  | نمایش آکودرین css cl"#00FFFF"
function accordion(ele) {
  var acc = document.getElementsByClassName("accordion");
  var i;

  for (i = 0; i < acc.length; i++) {

      ele.classList.toggle("active");
      var panel = ele.nextElementSibling;
      if (panel.style.display === "block") {
        panel.style.display = "none";
      } else {
        panel.style.display = "block";
      }

  }
}
// FUNC:hovertrue |
function hovertrue(eles) {
  // console.log(eles.checked);
  localStorage.setItem("hover",eles.checked);
}
// FUNC: load_css_list | cl"pink" لود لیست css
function load_css_list() {
  //css_remake_ele();
// css_prop_list
  $(".right_panel > .css").html("");
  var ret_html='';
var hover_checkbox='<input type="checkbox" id="hovercheckbox" onchange="hovertrue(this)" ><label for="hovercheckbox">hover</label><br>';
  ret_html=ret_html+hover_checkbox;
  var units_datlist='<datalist id="Units"><option value="%">%</option><option value="auto">auto</option><option value="vmax">vmax</option><option value="vmin">vmin</option><option value="vh">vh</option><option value="vw">vw</option><option value="rem">rem</option><option value="ch">ch</option><option value="ex">ex</option><option value="em">em</option><option value="pc">pc</option><option value="pt">pt</option><option value="in">in</option><option value="mm">mm</option><option value="px">px</option><option value="cm">cm</option></datalist>';
  //$(".right_panel > .css").append(units_datlist);
  ret_html=ret_html+units_datlist;
  $.each(css_prop_list, function() {
    if(this.type=="html"){

      var ele_make='';
      if(this.ele=="hr"){
      ele_make=ele_make+'<'+this.ele+' class="'+this.class+'">';
      }
      if(this.ele=="accordion_s"){
        ele_make=ele_make+'<button class="accordion" onclick="accordion(this)">'+this.text+'</button><div class="panel">';
      }
       if(this.ele=="accordion_e"){
        ele_make=ele_make+'</div>';
      }
      ret_html=ret_html+ele_make;
      //$(".right_panel > .css").append(ele_make);
    }

    if(this.type=="int"){

      var ele_make='';
      ele_make=ele_make+'<div class="inp_int">';
      ele_make=ele_make+'<h4 class="topinput">'+this.css+':</h4>';
      ele_make=ele_make+'<input id="t'+this.css+'" class="type" list="Units" name="" value="" onfocus="setthis_value_unchange(this)" oninput="change_rang(this.nextSibling)" onfocusout="this_value_unchange(this)" placeholder="units">';
       ele_make = ele_make+'<input id="v'+this.css+'" class="value"  type="number" value="" onwheel=""  oninput="change_rang(this)" csspro="'+this.css+'" placeholder="'+this.css+'"  >'
      ele_make=ele_make+'</div>';
      ret_html=ret_html+ele_make;
      // $(".right_panel > .css").append(ele_make);
    }

    if(this.type=="color"){


      var ele_make='';
      ele_make=ele_make+'<div class="inp_int">';
      ele_make=ele_make+'<h4 class="topinput">'+this.css+':</h4>';
      ele_make=ele_make+'<input id="t'+this.css+'" class="type" type="color" name="" value="#ffffff"  onchange="this.nextSibling.value=this.value;change_color(this.nextSibling);"  >';
       ele_make = ele_make+'<input id="v'+this.css+'" class="value"  type="text" value="#ffffff" onwheel=""  oninput="change_color(this)" csspro="'+this.css+'" placeholder="'+this.css+'"  >'
      ele_make=ele_make+'</div>';
      ret_html=ret_html+ele_make;
      // $(".right_panel > .css").append(ele_make);
    }

    if(this.type=="select"){

      var ele_make ="";
      ele_make=ele_make+'<div class="inp_int">';
      ele_make=ele_make+'<h4 class="topinput">'+this.css+'</h4>';
      ele_make=ele_make+'<select id="v'+this.css+'" name="" onchange="change_select(this)" csspro="'+this.css+'">';
      for (var i = 0; i < this.restype.length; i++) {
        ele_make=ele_make+'<option value="'+this.restype[i]+'">'+this.restype[i]+'</option>';


      }

      ele_make=ele_make+'</select>';
      ele_make=ele_make+'</div>';
      ret_html=ret_html+ele_make;
            // $(".right_panel > .css").append(ele_make);
    }

    if(this.type=="selectint"){
      var ele_make='';
      ele_make=ele_make+'<div class="inp_int">';

      ele_make=ele_make+'<datalist id="'+this.css+'">';
      for (var i = 0; i < this.restype.length; i++) {
        ele_make=ele_make+'<option value="'+this.restype[i]+'">'+this.restype[i]+'</option>';


      }

      ele_make=ele_make+'</datalist>';

      ele_make=ele_make+'<h4 class="topinput">'+this.css+':</h4>';
      ele_make=ele_make+'<input id="t'+this.css+'" class="type" list="Units" name="" value="" onfocus="setthis_value_unchange(this)" oninput="change_rang(this.nextSibling)" onfocusout="this_value_unchange(this)" placeholder="units">';
       ele_make = ele_make+'<input id="v'+this.css+'" class="value" list="'+this.css+'"  type="text" value="" onwheel=""  oninput="change_rang(this)" csspro="'+this.css+'" placeholder="'+this.css+'"  >'
      ele_make=ele_make+'</div>';
      ret_html=ret_html+ele_make;
      // $(".right_panel > .css").append(ele_make);
    }

    if(this.type=="selecttext"){
      var ele_make='';
      ele_make=ele_make+'<div class="inp_int">';

      ele_make=ele_make+'<datalist id="'+this.css+'">';
      for (var i = 0; i < this.restype.length; i++) {
        ele_make=ele_make+'<option value="'+this.restype[i]+'">'+this.restype[i]+'</option>';

      }

      ele_make=ele_make+'</datalist>';

      ele_make=ele_make+'<h4 class="topinput">'+this.css+':</h4>';

       ele_make = ele_make+'<input id="v'+this.css+'" class="valueselect" list="'+this.css+'"  type="text" value="" onwheel=""  oninput="change_text(this)" csspro="'+this.css+'" placeholder="'+this.css+'"  >'
      ele_make=ele_make+'</div>';
      ret_html=ret_html+ele_make;
      // $(".right_panel > .css").append(ele_make);
    }


    if(this.type=="fontselector"){
      var ele_make='';
      ele_make=ele_make+'<div class="inp_int">';

      ele_make=ele_make+'<datalist id="'+this.css+'">';
      if(this.restype!=null && this.restype!=""){
      for (var i = 0; i < this.restype.length; i++) {
        ele_make=ele_make+'<option value="'+this.restype[i]+'">'+this.restype[i]+'</option>';
      }
}
      $.each(active_file, function(i, item) {
        if(item.type=="font_temp"){
          var name =item.name;
          var fontname = name.split(".");
          ele_make=ele_make+'<option value="'+fontname[0]+'">'+fontname[0]+'</option>';
        }

      });

      ele_make=ele_make+'</datalist>';

      ele_make=ele_make+'<h4 class="topinput">'+this.css+':</h4>';

       ele_make = ele_make+'<input id="v'+this.css+'" class="valueselect" list="'+this.css+'"  type="text" onfocus="setthis_value_unchange(this)"  onfocusout="this_value_unchange(this)" value="" onwheel=""  oninput="change_text(this)" csspro="'+this.css+'" placeholder="'+this.css+'"  >'
      ele_make=ele_make+'</div>';
      ret_html=ret_html+ele_make;
      // $(".right_panel > .css").append(ele_make);
    }


    if(this.type=="selectimg"){
      var ele_make='';
      ele_make=ele_make+'<div class="inp_int">';

      ele_make=ele_make+'<datalist id="'+this.css+'">';
      for (var i = 0; i < this.restype.length; i++) {
        ele_make=ele_make+'<option value="'+this.restype[i]+'">'+this.restype[i]+'</option>';
      }

      ele_make=ele_make+'</datalist>';

      ele_make=ele_make+'<h4 class="topinput">'+this.css+':</h4>';
      ele_make=ele_make+'<input  class="type"  type="button" value="select img" onClick="show_file_selctor_input(\'img_temp\',\'#v'+this.css+'\''+",'url('"+",')'"+');">';
       ele_make = ele_make+'<input id="v'+this.css+'" class="value" list="'+this.css+'"  type="text" value="" onwheel=""  oninput="change_text(this)" csspro="'+this.css+'" placeholder="'+this.css+'"  >'
      ele_make=ele_make+'</div>';
      ret_html=ret_html+ele_make;
      // $(".right_panel > .css").append(ele_make);
    }



  });
  $(".right_panel > .css").html(ret_html);
}


function load_css_list_value() {
  css_remake_ele();
// css_prop_list
  $.each(css_prop_list, function() {
    if(this.type=="int"){
      var valinp;
      var typeinp="";
      if(get_val_css_att(this.css)!=null && get_val_css_att(this.css)!=undefined){
        var getvalueinput=get_val_css_att(this.css);
         valinp=getvalueinput.match(/\d+/g);
         typeinp=getvalueinput.match(/\D+/g);
      }else{
        valinp="";
        typeinp="";
      }

      $(".right_panel > .css > .panel > .inp_int > #t"+this.css).val(typeinp);
      $(".right_panel > .css > .panel > .inp_int > #v"+this.css).val(valinp);
    }

    if(this.type=="color"){
      if(get_val_css_att(this.css)!=null && get_val_css_att(this.css)!=undefined){
        var getvalueinput=get_val_css_att(this.css);
        if(getvalueinput.indexOf("#")==-1){
          getvalueinput=rgb2hex(color_name_to_rgb(getvalueinput));
        }

      }else{
        var getvalueinput="#000000";
      }
      $(".right_panel > .css > .panel > .inp_int > #t"+this.css).val(getvalueinput);
      $(".right_panel > .css > .panel > .inp_int > #v"+this.css).val(getvalueinput);
    }

    if(this.type=="select"){

      var ele_make ="";
      ele_make=ele_make+'<div class="inp_int">';
      ele_make=ele_make+'<h4 class="topinput">'+this.css+'</h4>';
      ele_make=ele_make+'<select class="" name="" onchange="change_select(this)" csspro="'+this.css+'">';
      for (var i = 0; i < this.restype.length; i++) {
        if(get_val_css_att(this.css)==this.restype[i]){
          $(".right_panel > .css > .panel > .inp_int > #v"+this.css).val(this.restype[i]);
      }
    }
  }

    if(this.type=="selectint"){
      var valinp;
      var typeinp="";
      if(get_val_css_att(this.css)!=null && get_val_css_att(this.css)!=undefined){
        var getvalueinput=get_val_css_att(this.css);
         valinp=getvalueinput.match(/\d+/g);
         typeinp=getvalueinput.match(/\D+/g);
      }else{
        valinp="";
        typeinp="";
      }
      $(".right_panel > .css").append(ele_make);
      $(".right_panel > .css > .panel > .inp_int > #t"+this.css).val(typeinp);
      $(".right_panel > .css > .panel > .inp_int > #v"+this.css).val(valinp);
    }

    if(this.type=="selecttext"){
      var valinp;
      var typeinp="";
      if(get_val_css_att(this.css)!=null && get_val_css_att(this.css)!=undefined){
        var getvalueinput=get_val_css_att(this.css);
         valinp=getvalueinput.match(/\d+/g);
         typeinp=getvalueinput.match(/\D+/g);
      }else{
        valinp="";
        typeinp="";
      }
      $(".right_panel > .css > .panel > .inp_int > #v"+this.css).val(getvalueinput);
    }


    if(this.type=="fontselector"){

if(get_val_css_att(this.css)!=null && get_val_css_att(this.css)!=undefined){
      var getvalueinput=get_val_css_att(this.css);
    }else{
        var getvalueinput="";
    }

      $(".right_panel > .css > .panel > .inp_int > #v"+this.css).val(getvalueinput);
    }


    if(this.type=="selectimg"){
      var valinp;
      var typeinp="";
      if(get_val_css_att(this.css)!=null && get_val_css_att(this.css)!=undefined){
        var getvalueinput=get_val_css_att(this.css);
         valinp=getvalueinput.match(/\d+/g);
         typeinp=getvalueinput.match(/\D+/g);
      }else{
        valinp="";
        typeinp="";
      }
      $(".right_panel > .css > .panel > .inp_int > #v"+this.css).val(getvalueinput);
    }
  });
}


// FUNC: show_file_selctor_input |
function show_file_selctor_input(getdata,getinputdat,befordata=null,afterdata=null) {
  $(".show_select_file").toggle();
  set_modal_in_center(".show_select_file");
  load_folder_to_array(getdata);
var data=eval(getdata);

  var htm_ret='<ul>';
  $.each(data, function(i, item) {
    if(getdata=="img_temp"){
        htm_ret= htm_ret+'<li class="imglist" onclick="set_data_to_input_with_option(\''+getinputdat+'\',\''+befordata+getdata+"/"+item+afterdata+'\',\'input\');" ><img src="img_temp/'+item+'" ></li>';
    }else{
        htm_ret= htm_ret+'<li onclick="set_data_to_input_with_option(\''+getinputdat+'\',\''+getdata+"/"+item+'\',\'input\');"">'+item+'</li>';
    }

  });


htm_ret= htm_ret+'</ul>';
$(".show_select_file > .show_listfile").html(htm_ret);
}

// FUNC: set_data_to_input |
function set_data_to_input_with_option(inputid,data,event_action=null) {
console.log(data);
    if(event_action!=null ){
      $(inputid).val(data).trigger(event_action);
    }else{
      $(inputid).val(data);

    }


}

// FUNC: select hover item | انتخاب آیتم ها صفحه  cl"Aqua"
$(document).ready(function() {
  $(".editor").on("mouseover", "*", function(e) {
    $(this).css("border", "solid 1px red");
    var cur_idlist = $(e.target).attr("idlist");
    $(".itemid").text(cur_idlist);

  });

  $(".editor").on("mouseout", "*", function(e) {
    $(this).css("border", "");
  });

  $(".editor").on("contextmenu", "*", function(e) {
    //console.log(e);
    //console.log($(".item_selector").width());
    var modal_width=$(".item_selector").width()+50;
    if ((e.pageX+modal_width)>$(window).width() ) {
      $(".item_selector").css("left",$(window).width()-modal_width);
      $(".item_selector").css("top",e.pageY);
    }
    else {
      $(".item_selector").css("left",e.pageX);
      $(".item_selector").css("top",e.pageY);
    }
    $(".item_selector").css("display","block");

    var cur_idlist = $(e.target).attr("idlist");

    if (cur_idlist.indexOf("-") >= 0) {
      var array_cur_idlist = cur_idlist.split('-');
      var itemselect = list_ele[array_cur_idlist[0]];
      for (var i = 1; i < array_cur_idlist.length; i++) {
        itemselect = itemselect['children'][array_cur_idlist[i]];
      }

    } else {

    }
    currentitem = cur_idlist;
    $(".itemid").text(cur_idlist);
    e.stopPropagation();
     e.preventDefault();
  });

  $(".editor").on("dblclick", "*", function(e) {
    //console.log(e);
    //console.log($(".item_selector").width());


    var cur_idlist = $(e.target).attr("idlist");

    if (cur_idlist.indexOf("-") >= 0) {
      var array_cur_idlist = cur_idlist.split('-');
      var itemselect = list_ele[array_cur_idlist[0]];
      for (var i = 1; i < array_cur_idlist.length; i++) {
        itemselect = itemselect['children'][array_cur_idlist[i]];
      }

    } else {

    }
    currentitem = cur_idlist;
    $(".itemid").text(cur_idlist);
    modal_edite_item();
    e.stopPropagation();

  });

  $(".editor").on("click", "*", function(e) {
var cur_idlist = $(e.target).attr("idlist");
    currentitem = cur_idlist;
    css_remake_ele();

    //load_css_list();
    load_css_list_value();

  });


});
// FUNC: | get_item_by_index
function get_item_by_index(cur_idlist) {
  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    for (var i = 1; i < array_cur_idlist.length; i++) {
      itemselect = itemselect['children'][array_cur_idlist[i]];
    }
    //console.log(itemselect);
    return itemselect;
  } else {
    //console.log(list_ele[currentitem]);
    return list_ele[cur_idlist];
  }
}
// FUNC: show_selector_file |
function show_selector_file(getdata,getinputdat) {
  $(".show_select_file").toggle();
  set_modal_in_center(".show_select_file");
  load_folder_to_array(getdata);
var data=eval(getdata);


  var htm_ret='<ul>';
  $.each(data, function(i, item) {
    if(getdata=="img_temp"){
        htm_ret= htm_ret+'<li class="imglist" onclick="set_data_to_input(\''+getinputdat+'\',\''+getdata+"/"+item+'\'); set_src_to_img(\''+getinputdat+'\',\''+getdata+"/"+item+'\') ;"><img src="img_temp/'+item+'" ></li>';
    }else{
        htm_ret= htm_ret+'<li onclick="set_data_to_input(\''+getinputdat+'\',\''+getdata+"/"+item+'\');"">'+item+'</li>';
    }

  });


htm_ret= htm_ret+'</ul>';
$(".show_select_file > .show_listfile").html(htm_ret);
}
// FUNC: set_data_to_input |
function set_data_to_input(inputid,data) {
  $(inputid).val(data);
}
// FUNC: set_src_to_img |
function set_src_to_img(imgclass,src) {
  $(imgclass).attr("src",src);
}
// FUNC: make_html_form |  ساخت فرم ویرایش اطلاعات المنت ها cl"#556B2F"
function make_html_form(stringindex) {
  // var div_dom = new Array("div", "artist");
  // if (jQuery.inArray(item["type"], div_dom) !== -1) {
  //   if(item["children"].length<1){
  //     return '<button idlist="'+item["id"]+'">insert_childe</button><input type="text" idlist="'+item["id"]+'" typelist="'+item["id"]+'" value="'+item["text"]+'" >'
  //   }else{
  //
  //   }
  //
  // }
var items = get_item_by_index(stringindex);
var att=[];
//console.log(items);
var input_type_text = new Array("22" , "class");
var input_type_color = new Array("22" , "");
var input_type_range = new Array("22" , "");
var input_type_number = new Array("22" , "");
var input_type_textaria = new Array("text" , "");
  var htmlret = "";
  htmlret = htmlret + '<label>' + stringindex + '</label>';
  $.each(items, function(item, value) {
//console.log(item);
htmlret = htmlret + '<div class="main_data">';

    if (jQuery.inArray(item, input_type_text) !== -1) {
        htmlret = htmlret + '<label>' + item + '</label>';
      htmlret = htmlret + '<input type="text" idlist="' + stringindex + '" class="' + item + '" value="' + value + '" ><br>';
    }
    if (jQuery.inArray(item, input_type_textaria) !== -1) {
        htmlret = htmlret + '<label>' + item + '</label>';
      htmlret = htmlret + '<textarea type="text" idlist="' + stringindex + '" class="' + item + '"  >' + value + ' </textarea> <br>';
    }


    htmlret = htmlret + '</div>';


htmlret = htmlret + '<div class="css_data">';
    // var div_dom1 = new Array( "css" , "555");
    // if (jQuery.inArray(item, div_dom1) !== -1) {
    //     htmlret = htmlret + '<label>' + item + '</label>';
    //   htmlret = htmlret + '<textarea type="text" idlist="' + stringindex + '" class="' + item + '"  >' + value + ' </textarea> <br>';
    //
    //     htmlret = htmlret + '<div id="completecss"></div><input type="text"  id="inputes" onkeypress="chenge_value_input(this,event,\'.' + item + '\',\'completecss\')"  ><br>';
    //
    // }
    //console.log(item);
    //console.log(value);
    for (var i = 0; i < auto_comp.length; i++) {

      if (jQuery.inArray(auto_comp[i], input_type_text) !== -1) {
          htmlret = htmlret + '<label>' + auto_comp[i] + '</label>';
        htmlret = htmlret + '<input type="text" idlist="' + stringindex + '" class="' + auto_comp[i] + '" value="' + "" + '" ><br>';
      }
    }

    htmlret = htmlret + '</div>';


if (item=="attr") {
  att=value;
}



    var childe_dom = new Array("children", "888");
    if (jQuery.inArray(item, childe_dom) !== -1) {
      if(value!=null){
        htmlret = htmlret + '<ul>';
        for (var i = 0; i < value.length; i++) {
          htmlret = htmlret+ '<li idlist="' + stringindex +"-"+i+ '" onclick="modal_edite_item(this)">' +value[i]['type']+ '</li>';
        }
        htmlret = htmlret + '</ul>';
      }
    }

  });

  if (att!=null) {
//console.log(att);
    $.each(att, function(item, value) {
      console.log(item, value);
    var div_dom3 = new Array( "src" , "file");
    if (jQuery.inArray(item, div_dom3) !== -1) {
        htmlret = htmlret + '<label>' + item + '</label>';
        htmlret = htmlret + '<input type="text" idlist="' + stringindex + '" class="' + item + '" value="' + value + '" ><br>';
        htmlret = htmlret + '<img style="width: 100px;"  class="' + item + '" src="' + value + '" ><br>';
      htmlret = htmlret + '<button type="button" onClick="show_selector_file(\'img_temp\',\'.' + item + '\')" idlist="' + stringindex + '" class="' + item + '"  >select image </button> <br>';

        htmlret = htmlret + '<br>';

    }else{
      console.log(item);
      htmlret = htmlret + '<label>' + item + '</label>';
    htmlret = htmlret + '<input type="text" idlist="' + stringindex + '" class="' + item + '" value="' + value + '" ><br>';
    }

  });
  }


  return htmlret;
}

function modal_edite_item(getitem=null) {
  set_modal_in_center(".edit_form");
  $(".edit_form > .list_item").html("");
  var html_form;
  if(getitem==null){
    html_form = make_html_form(currentitem);
    css_remake_ele();
    load_css_list_value();
  }else{
    html_form = make_html_form($(getitem).attr("idlist"));
    currentitem = $(getitem).attr("idlist");
    css_remake_ele();
    load_css_list_value();
  }

  $(".edit_form").css("display", "block");
  $(".edit_form > .list_item").append(html_form);



}
// FUNC: layer_item_select |
function layer_item_select(getitem) {
  html_form = make_html_form($(getitem).attr("idlist"));
  currentitem = $(getitem).attr("idlist");
  css_remake_ele();
  load_css_list_value();
}

function save_editform() {
  var allitem = $(".edit_form > .list_item").find("input");
  for (var i = 0; i < allitem.length; i++) {
    if(allitem[i]['className'].length > 0){
      var main_att = new Array("type","css","text","class");
      if (jQuery.inArray(allitem[i]['className'], main_att) !== -1) {
        save_item_by_index($(allitem[i]).attr("idlist"),allitem[i]['className'],allitem[i]['value']);
      }else{
        if(allitem[i]['className']=="src"){
          save_item_by_index_attr($(allitem[i]).attr("idlist"),allitem[i]['className'],allitem[i]['value']);
        }else{
          save_item_by_index_attr($(allitem[i]).attr("idlist"),allitem[i]['className'],allitem[i]['value']);
        }
      }


    }

  }

  var allitem = $(".edit_form > .list_item").find("textarea");
  for (var i = 0; i < allitem.length; i++) {
    if(allitem[i]['className'].length > 0){
      //console.log(allitem[i]['value']);
      save_item_by_index($(allitem[i]).attr("idlist"),allitem[i]['className'],allitem[i]['value']);
    }

  }

  load_list_ele();

}
function delete_editform() {
  remove_item_by_index(currentitem);
  load_list_ele();
  closeform();

}
// FUNC:save_item_by_index |
function save_item_by_index(cur_idlist,typitem,save_value) {
  //console.log(cur_idlist,typitem,save_value);
  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    for (var i = 1; i < array_cur_idlist.length; i++) {
      //itemselect = itemselect['children'][array_cur_idlist[i]];
      action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
    }
    //console.log(action_str+"['"+typitem+"']='"+save_value+"'");
    //eval(action_str+"['"+typitem+"']='"+save_value+"'");
    eval(action_str)[typitem]=save_value;

  } else {
    //console.log(list_ele[currentitem]);
     list_ele[cur_idlist][typitem]=save_value;
  }
}
// FUNC:save_item_by_index_attr |
function save_item_by_index_attr(cur_idlist,typitem,save_value) {
  //console.log(cur_idlist,typitem,save_value);
  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    for (var i = 1; i < array_cur_idlist.length; i++) {
      //itemselect = itemselect['children'][array_cur_idlist[i]];
      action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
    }
    //console.log(action_str+"['"+typitem+"']='"+save_value+"'");
    //eval(action_str+"['"+typitem+"']='"+save_value+"'");
    eval(action_str)["attr"][typitem]=save_value;

  } else {
    //console.log(list_ele[currentitem]);
     list_ele[cur_idlist]["attr"][typitem]=save_value;
  }
}


function closeform() {
    $(".edit_form").css("display", "none");
}
// FUNC: show_page | cl"red"
function show_page(namepage) {
  $(".page").css("display","none");
  $('.page').each(function(i, obj) {
    if($(obj).hasClass(namepage)==true){
      $(obj).css("display","");
    }
});

}
function save_json_code_instead_jsvar() {
  var get_code=$(".json_editor > .listsdiv").text();
  var get_display_status=$(".editor").css("display");
  //console.log(get_code);
  list_ele= JSON.parse(get_code);
  load_list_ele();
  $(".editor").css("display",get_display_status);
}
// FUNC: form_item_sortable cl"#7FFF00" |
function form_item_sortable() {
  // $(".ui_layer").css("display", "block");
show_page("json_editor");
  var editor = new JsonEditor(".json_editor > .listsdiv", list_ele);
  console.log(editor);
  document.getElementById("listsdiv").addEventListener("input", function() {
    console.log("input event fired");
}, false);
  //new JSONedtr( JSON.stringify(list_ele), '.ui_layer > .listsdiv' );

// var options = {
// 	opener: {
// 		active: true,
// 		as: 'html',  // or "class"
// 		close: '<i class="fa fa-minus red"></i>', // or 'fa fa-minus'
// 		open: '<i class="fa fa-plus"></i>', // or 'fa fa-plus'
// 		openerCss: {
// 			'display': 'inline-block', // Default value
// 			'float': 'left', // Default value
// 			'width': '18px',
// 			'height': '18px',
// 			'margin-left': '-35px',
// 			'margin-right': '5px',
// 			'background-position': 'center center', // Default value
// 			'background-repeat': 'no-repeat' // Default value
// 		},
// 		// or like a class. Note that class can not rewrite default values.
// 		// To rewrite defaults you have to do it through css object.
// 		openerClass: 'your-class-name'
// 	}
// }
//
// $('.ui_layer > .lists').sortableLists(options);
// jQuery(".layers >  ul").html('');
// layers = list_ele;
//
// var number = 0;
// var html_li ='<li class="main" >';
// html_li = html_li +'<span  onclick="modal_edite_body()">body</span>';
// html_li = html_li + '<ul>';
// jQuery.each(layers, function(i) {
//   var current_id=i;
//
//   if(list_ele[i].class!=null && list_ele[i].class!=""){
//     var item_text=list_ele[i].class;
//   }else{
//   var item_text=list_ele[i].type;
//   }
//    html_li =html_li + '<li class="' + i + '" >';
//   html_li = html_li +'<span idlist="' + i + '" ondblclick="modal_edite_item(this)" onClick="layer_item_select(this)"><div>'+item_text+'</div></span>';
//   if(list_ele[i].children!=null && list_ele[i].children.length >0 ){
//     html_li = html_li + '<ul>';
//     html_li = html_li +get_childe_layer(list_ele[i].children,current_id);
//     html_li = html_li + '</ul>';
//   }
//
// html_li = html_li + '</ul>';
//
//
//   html_li = html_li + '</li>';
//
//   number = number + 1;
//
// });
// jQuery(".ui_layer >  .lists").append(html_li);
// name = currentitem;

}

function get_all_layers() {
  //console.log(list_ele);
//var $tree = $('.myTree');

//$('#drag').draggable(/* options/callbacks or command */);
// $('.layers').sortable(/* options/callbacks or command */);


// $(".myTree").fancytree({
//         extensions: ["edit", "filter","dnd"],
//         source: list_ele,
//         init: function(event, data){
//       // A node was activated: display its title:
//       console.log(data);
//
//     },
//     renderTitle: function(event, data) {
//         // Optionally tweak data.node.span
//         console.log(data.node);
//         if(data.node.data.class!=null && data.node.data.class!=""){
//           var title=data.node.data.class;
//         }else{
//           var title=data.node.type;
//         }
//         data.node.title=title;
//         return title;
//           // $(data.node.span).text( data.node.type);
//       //  console.log(event, data);
//       },
//       dnd: {
// 				autoExpandMS: 400,
// 				focusOnClick: true,
// 				preventVoidMoves: true, // Prevent dropping nodes 'before self', etc.
// 				preventRecursiveMoves: true, // Prevent dropping nodes on own descendants
// 				dragStart: function(node, data) {
// 					/** This function MUST be defined to enable dragging for the tree.
// 					 *  Return false to cancel dragging of node.
// 					 */
// 					return true;
// 				},
// 				dragEnter: function(node, data) {
// 					/** data.otherNode may be null for non-fancytree droppables.
// 					 *  Return false to disallow dropping on node. In this case
// 					 *  dragOver and dragLeave are not called.
// 					 *  Return 'over', 'before, or 'after' to force a hitMode.
// 					 *  Return ['before', 'after'] to restrict available hitModes.
// 					 *  Any other return value will calc the hitMode from the cursor position.
// 					 */
// 					// Prevent dropping a parent below another parent (only sort
// 					// nodes under the same parent)
// /* 					if(node.parent !== data.otherNode.parent){
// 						return false;
// 					}
// 					// Don't allow dropping *over* a node (would create a child)
// 					return ["before", "after"];
// */
// 				   return true;
// 				},
// 				dragDrop: function(node, data) {
// 					/** This function MUST be defined to enable dropping of items on
// 					 *  the tree.
// 					 */
// 					data.otherNode.moveTo(node, data.hitMode);
// 				}
// 			}
//       });




  jQuery(".layers >  ul").html('');
  layers = list_ele;

  var number = 0;
  var html_li ='<li class="main" >';
  html_li = html_li +'<span  onclick="modal_edite_body()">body</span>';
  html_li = html_li + '<ul>';
  jQuery.each(layers, function(i) {
    var current_id=i;

    if(list_ele[i].class!=null && list_ele[i].class!=""){
      var item_text=list_ele[i].class;
    }else{
    var item_text=list_ele[i].type;
    }
     html_li =html_li + '<li class="' + i + '" >';
    html_li = html_li +'<span idlist="' + i + '" ondblclick="modal_edite_item(this)" onClick="layer_item_select(this)"><div>'+item_text+'</div></span>';
    if(list_ele[i].children!=null && list_ele[i].children.length >0 ){
      html_li = html_li + '<ul>';
      html_li = html_li +get_childe_layer(list_ele[i].children,current_id);
      html_li = html_li + '</ul>';
    }

html_li = html_li + '</ul>';


    html_li = html_li + '</li>';

    number = number + 1;

  });
  jQuery(".layers >  ul").append(html_li);
  name = currentitem;

  // jQuery(".layers >  ul > li").css('border', '0px');
  // jQuery(".layers >  ul > ." + name).css('border', '#9E9E9E solid 1px');
}
function get_childe_layer(layers,thisid) {
    var html_li="";
jQuery.each(layers, function(i) {
  var current_id=thisid+"-"+i;

  if(layers[i].class!=null && layers[i].class!="" ){
    var item_text=layers[i].class;
  }else{
  var item_text=layers[i].type;
  }
  html_li =html_li + '<li class="' + thisid + '" >';
  html_li = html_li +'<span idlist="' + current_id + '" ondblclick="modal_edite_item(this)" onClick="layer_item_select(this)"><div>'+item_text+'</div></span>';

  if(layers[i].children!=null && layers[i].children.length >0 ){
    html_li = html_li + '<ul>';
    html_li = html_li +get_childe_layer(layers[i].children,current_id);
    html_li = html_li + '</ul>';
  }


html_li = html_li + '</li>';
});

    return html_li;
}
// FUNC: toggle_rpanel |
function toggle_rpanel() {
  $(".right_panel").toggle();
  $(".clseo_btn").toggleClass("clseo_btn_open");

}
// FUNC: showtabs |
function showtabs(tabsname) {
  var elements = document.getElementsByClassName('tbs_layout');

  for (var i = 0; i < elements.length; i++) {
      elements[i].style.display = "none";
  }

  document.getElementsByClassName(tabsname)[0].style.display="block";
}
// FUNC:change_rang |
function change_rang(input) {
var csspro = $(input).attr('csspro');
var value=$(input).val();
// var typedat=$(input).siblings('#t'+csspro).val();
var typedat=$(input).prev().val();
css_att_set_change_value(csspro,value+typedat);
css_remake_ele();
load_list_ele();
}
function change_text(input) {
var csspro = $(input).attr('csspro');
var value=$(input).val();
// var typedat=$(input).siblings('#t'+csspro).val();
css_att_set_change_value(csspro,value);
css_remake_ele();
load_list_ele();
}
function change_color(input) {
var csspro = $(input).attr('csspro');
var value=$(input).val();
css_att_set_change_value(csspro,value);
css_remake_ele();
load_list_ele();
}
// FUNC:change_number |
function change_number(input) {
var value=$(input).val();
var typedat=$(input).siblings('.type').val();
var result=$(input).siblings('.result').text(value+typedat);
var csspro = $(input).attr('csspro');
css_att_set_change_value(csspro,value+typedat);
css_remake_ele();
load_list_ele();
}

function change_select(select) {
  var value=$(select).val();
var csspro = $(select).attr('csspro');
css_att_set_change_value(csspro,value);
load_list_ele();
}
function css_remake_ele() {
  var csslist={};
  $.each(css_prop_list, function() {
    if(get_val_css_att(this.css)!=null){

      csslist[this.css] =get_val_css_att(this.css);
    }
  });
  //return csslist;

   var cur_idlist=currentitem;

  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    for (var i = 1; i < array_cur_idlist.length; i++) {
      action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
    }
    if(eval(action_str) === undefined){
      return false;
    }else{
      if(eval(action_str) === undefined || eval(action_str)['children'] === null || eval(action_str)['children'] === undefined  ){
        eval(action_str)['css']=[];
      }
      if (localStorage.getItem("hover")=="true") {
        eval(action_str)['csshover']=csslist;
      }else{
      eval(action_str)['css']=csslist;
      }

      return true;
    }
  } else {
    if(list_ele[cur_idlist] === undefined){
      return false;
    }else{
      if(list_ele[cur_idlist]["css"] == null){
        list_ele[cur_idlist]["css"]=[];
      }

      if (localStorage.getItem("hover")=="true") {
        list_ele[cur_idlist]['csshover']=csslist;
      }else{
      list_ele[cur_idlist]['css']=csslist;
      }

    }


  }


}
// FUNC: css_att_set_change_value |
function css_att_set_change_value(propety,value) {

  var save_value ='{"'+propety+'":"'+value+'"}';
   var cur_idlist=currentitem;

  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    for (var i = 1; i < array_cur_idlist.length; i++) {
      //itemselect = itemselect['children'][array_cur_idlist[i]];
      action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
    }

    // list_ele[0]['children'][1]['children'].push(JSON.parse('{"id":0,"type":"button","children":{},"text":"Primary","class":"btn btn-primary w-auto me-1 mb-0","css":null}'));

if(eval(action_str) === undefined){
  return false;
}else{
  if(eval(action_str) === undefined || eval(action_str)['children'] === null || eval(action_str)['children'] === undefined  ){
    eval(action_str)['css']=[];
  }
eval(action_str)['css'][propety]=value;
if(value==null ||  value=="" ){
delete eval(action_str)['css'][propety];
}
  // eval(action_str)['css'].push(JSON.parse((save_value)));
  return true;
}


  } else {
    if(list_ele[cur_idlist] === undefined){
      return false;
    }else{
      if(list_ele[cur_idlist]["css"] == null){
        list_ele[cur_idlist]["css"]=[];
      }

list_ele[cur_idlist]['css'][propety]=value;
if(value==null ||  value=="" ){
delete list_ele[cur_idlist]['css'][propety];
}
       //list_ele[cur_idlist]['css'].push(JSON.parse(save_value));
    }


  }
  //list_ele[2]['children'].push(save_value);
}

// FUNC: get_val_css_att |
function get_val_css_att(propety) {
   var cur_idlist=currentitem;
   if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    for (var i = 1; i < array_cur_idlist.length; i++) {
      //itemselect = itemselect['children'][array_cur_idlist[i]];
      action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
    }

    // list_ele[0]['children'][1]['children'].push(JSON.parse('{"id":0,"type":"button","children":{},"text":"Primary","class":"btn btn-primary w-auto me-1 mb-0","css":null}'));

if(eval(action_str) === undefined){
  return false;
}else{
  if(eval(action_str) === undefined || eval(action_str)['children'] === null || eval(action_str)['children'] === undefined  ){
    return false;
  }
  // eval(action_str)['css'].push(JSON.parse((save_value)));

  if (localStorage.getItem("hover")=="true") {
    //console.log("csshover:",eval(action_str)['csshover'][propety]);
    return eval(action_str)['csshover'][propety];
  }else{
    //console.log("css:",eval(action_str)['css'][propety]);
    return eval(action_str)['css'][propety];
  }

}


  } else {
    if(list_ele[cur_idlist] === undefined){
      return false;
    }else{
      if(list_ele[cur_idlist]["css"] == null){
        return false;
      }

return list_ele[cur_idlist]['css'][propety];
       //list_ele[cur_idlist]['css'].push(JSON.parse(save_value));
    }


  }
  //list_ele[2]['children'].push(save_value);
}
// FUNC: getPageScroll |
function getPageScroll() {
    var xScroll, yScroll;
    if (self.pageYOffset) {
      yScroll = self.pageYOffset;
      xScroll = self.pageXOffset;
    } else if (document.documentElement && document.documentElement.scrollTop) {
      yScroll = document.documentElement.scrollTop;
      xScroll = document.documentElement.scrollLeft;
    } else if (document.body) {// all other Explorers
      yScroll = document.body.scrollTop;
      xScroll = document.body.scrollLeft;
    }
    return new Array(xScroll,yScroll)
}
// FUNC: set_modal_in_center |
function set_modal_in_center(modal) {
  var page_scroll=getPageScroll();
  var width_window=$(window).width();
  var height_window=$(window).height();
  var width_modal=$(modal).width();
  var height_modal=$(modal).height();
  var res_x=(width_window-width_modal)/2;
  var res_y=(height_window-height_modal)/2;
  $(modal).css("left",res_x);
  $(modal).css("top",page_scroll[1]);
  //console.log(page_scroll);
}
// FUNC:show_ui_list |
function show_ui_list(tempname=null,action=null) {
set_modal_in_center(".ui_list");
  $(".ui_list").css("display","block");
  $(".ui_list > ul").html("");
  if(action!=null){
    current_show_ui_list=action;
  }else{
    if(current_show_ui_list==null){
      current_show_ui_list="basic";
    }
  }
  if(tempname!=null){
     current_ui="ui_json/"+tempname;
  }else if(current_ui==null){
     current_ui="ui_json/basic.json";
  }
  //console.log(current_ui);

  $.getJSON(current_ui, function(json) {

    temp_blok=json;
    var json_html=make_ele_html(json);
    for (var i = 0; i < json_html.length; i++) {
      $(json_html).attr("onclick", "addblock("+i+")");
      //console.log($(json_html[i])[0].tagName);
       //$(".ui_list > ul").append('<li>'+json_html[i].outerHTML+'</li>');
      $(".ui_list > ul").append('<li onclick="addblock('+i+',\''+current_show_ui_list+'\')">'+$(json_html[i])[0].tagName+'</li>');
    }

});
}


// FUNC:  show_select_form_file | نمایش پنل انتخاب فایل cl"#DC143C"
function show_select_form_file(getdata) {
  $(".select_form_file").toggle();
  load_folder_to_array(getdata);
var data=eval(getdata);


  var htm_ret='<ul>';
  $.each(data, function(i, item) {
      htm_ret= htm_ret+'<li onclick="activefile(\''+item+'\',\''+getdata+'\');">'+item+'</li>';
  });


htm_ret= htm_ret+'</ul>';
$(".select_form_file > .show_listfile").html(htm_ret);
}

// FUNC:  show_active_form_file | cl"#DC143C"
function show_active_form_file() {
  $(".show_active_file").toggle();

 console.log(active_file);

  var htm_ret='<ul>';
  $.each(active_file, function(i, item) {

      htm_ret= htm_ret+'<li onclick="remove_activefile(\''+item.name+'\',\''+item.type+'\');">'+item.name+'</li>';
  });


htm_ret= htm_ret+'</ul>';
$(".show_active_file > .show_listfile").html(htm_ret);
}
// FUNC: active_file |  cl"#00FFFF"
function activefile(file_name, type_file) {
  var new_file ={
    type : type_file,
  name : file_name
};

  if (active_file != null) {
    var count_list = active_file.length;
    var find = false;
    for (var i = 0; i < active_file.length; i++) {
      if (active_file[i].name == file_name) {
        find = true;
      }
    }
    if (find == false) {
      active_file[count_list] = new_file;
      load_css_list();
    }
  } else {
    var count_list = 0;
    active_file[count_list] = new_file;
  }

  //new_block["id"]=count_list;



  load_files_to_html();
}

// FUNC: remove_activefile |  cl"#00FFFF"
function remove_activefile (file_name, type_file) {


  if (active_file != null) {
    var count_list = active_file.length;
    var find = false;

    for (var i = 0; i < active_file.length; i++) {

      if (active_file[i].name == file_name) {

        var fname = active_file[i]['name'].split(".")[0];
        if(active_file[i]['type']=="css_temp"){
          if($('#'+fname).length){
            $('#'+fname).remove();
          }
        }

        if(active_file[i]['type']=="js_temp"){
          if($('#'+fname).length){
            $('#'+fname).remove();
          }
        }
        if(active_file[i]['type']=="font_temp"){
          if($('#'+fname).length){
            var fontname = active_file[i]['name'].split(".");
            console.log(font_this_page);



            var index = font_this_page.indexOf(fontname);
            if (index !== -1) {
              font_this_page.splice(index, 1);
            }
            console.log(font_this_page);
          $('#'+fname).remove();
        }



        }

delete  active_file[i];
      active_file = active_file.filter(value => Object.keys(value).length !== 0);
        load_css_list();
        // find = true;
      }
    }

    // if (find == true) {
    //   active_file[count_list] = new_file;
    //
    // }
  }
  //new_block["id"]=count_list;


  var htm_ret='<ul>';
  $.each(active_file, function(i, item) {

      htm_ret= htm_ret+'<li onclick="remove_activefile(\''+item.name+'\',\''+item.type+'\');">'+item.name+'</li>';
  });
  htm_ret= htm_ret+'</ul>';
  $(".show_active_file > .show_listfile").html(htm_ret);

  load_files_to_html();
}
// FUNC: load_files_to_html|  cl"#008B8B"
function load_files_to_html() {
for (var i = 0; i < active_file.length; i++) {
  var fname = active_file[i]['name'].split(".")[0];
  if(active_file[i]['type']=="css_temp"){
    if(!$('#'+fname).length){
      $('head').append('<link id="'+fname+'" rel="stylesheet" href="'+active_file[i]['type']+"/"+active_file[i]['name']+'" type="text/css" />');
    }
  }
  if(active_file[i]['type']=="js_temp"){
    if(!$('#'+fname).length){
      $('head').append(' <script id="'+fname+'" src="'+active_file[i]['type']+"/"+active_file[i]['name']+'"></script>');
    }
  }
  if(active_file[i]['type']=="font_temp"){
    var fontname = active_file[i]['name'].split(".");
    if(font_this_page!=null){var count_list=font_this_page.length;}else{var count_list=0;}
    var new_font=[];
    new_font.fontname=fontname[0];

  if(!$('#'+fname).length){
    $("head").prepend("<style id=\""+fname+"\" >@font-face {font-family: '"+fontname[0]+"';src: url('" + active_file[i]['type']+"/"+active_file[i]['name'] + "');}</style>");
    font_this_page[count_list] = new_font;
  }



  }
}
}

// FUNC: make_css_font|  cl"#008B8B"
function make_css_font() {
  var ret_string="";
for (var i = 0; i < active_file.length; i++) {
  var fname = active_file[i]['name'].split(".")[0];

if(active_file[i]['type']=="font_temp"){
    var fontname = active_file[i]['name'].split(".");
    var new_font=[];
    new_font.fontname=fontname[0];
    ret_string=ret_string+"@font-face {font-family: '"+fontname[0]+"';src: url('../fonts/"+active_file[i]['name'] + "');}"+"\n";
  }
}
return  ret_string;
}
// FUNC: convertcode| cl"yellow"
function convertcode() {
var gethtmlcode=$(".convert_html_to_json > .htmlcode").val();
var json_convert=($(gethtmlcode).toArray());
var object_convert=convert_array_to_json(json_convert);
object_convert = object_convert.slice(0, -1);
object_convert = object_convert.substring(1);
// console.log(json_convert);
 //console.log(JSON.stringify(object_convert));
//console.log(object_convert);
$(".convert_html_to_json > .result").html(object_convert);
}

// FUNC: convert_array_to_object |
function convert_array_to_object(this_array) {
  var ret_eles=[];
var get_atrr=["class","style"];
var e=0;
this_array.forEach(el => {

    //console.log($(el));
  if(typeof(el.tagName)!= "undefined" &&  el.tagName!==null &&  el.tagName!=="" && el.tagName!= "undefined"){
    var new_ele=[];
    new_ele["attr"]=[];
    new_ele["children"]=[];
    new_ele["type"]=el.tagName;
    // new_ele["css"]=el.style.cssText;
    // new_ele["text"]=el.textContent;
    // new_ele["class"]=el.className;
//console.log(e+el.tagName);

    new_ele["css"]= ((typeof(el.style)!= "undefined") ? el.style.cssText : "");
    new_ele["text"]= ((typeof(el.textContent)!= "undefined") ? el.textContent : "");
    new_ele["class"]= ((typeof(el.className)!= "undefined") ? el.className : "");

    var nodes=[], values=[];
for (var att, i = 0, atts = el.attributes, n = atts.length; i < n; i++){
    att = atts[i];
    nodes.push(att.nodeName);
    values.push(att.nodeValue);
    if (jQuery.inArray(att.nodeName, get_atrr) !== -1) {
      //new_ele[att.nodeName]=att.nodeValue;
    }else{
      new_ele["attr"][att.nodeName]=att.nodeValue;
    }
}
if(el.children!=null){
new_ele["children"]=convert_array_to_object($(el.children).toArray());
}
ret_eles[e]=new_ele;
e++;
}
//console.log(nodes);
//console.log(values);
//console.log(new_ele);

//console.log(ret_eles);

});
return ret_eles;
}
// FUNC: convert_array_to_json |
function convert_array_to_json(this_array) {
  var ret_eles="";
var get_atrr=["class","style"];
var e=0;
this_array.forEach(el => {

    //console.log($(el));
  if(typeof(el.tagName)!= "undefined" &&  el.tagName!=null &&  el.tagName!="" && el.tagName!= "undefined"){
   var new_ele='{';
     //var new_ele='"item'+e+'":{';
    // new_ele["attr"]=[];
    // new_ele["children"]=[];
    new_ele=new_ele+ '"type": "'+el.tagName+'",';
    // new_ele["css"]=el.style.cssText;
    // new_ele["text"]=el.textContent;
    // new_ele["class"]=el.className;
//console.log(e+el.tagName);

var textContent=$(el).clone().children().remove().end().text();
textContent=textContent.replaceAll(/\s/g,' ');
//var textContent=el.textContent.replaceAll(/\s/g,' ');
    new_ele=new_ele+'"css":"' + el.style.cssText.trim()+'",';
  new_ele=new_ele+'"text":"'+ textContent+'",';
    new_ele=new_ele+'"class":"'+ el.className+'",';

    var nodes=[], values=[];
    var att_str="";

for (var att, i = 0, atts = el.attributes, n = atts.length; i < n; i++){
    att = atts[i];
    nodes.push(att.nodeName);
    values.push(att.nodeValue);

    if (jQuery.inArray(att.nodeName, get_atrr) !== -1) {
      //new_ele[att.nodeName]=att.nodeValue;
    }else{
      //new_ele["attr"][att.nodeName]=att.nodeValue;
      var nodevaluses=att.nodeValue;
      if(att.nodeName=="src"){
        nodevaluses="img_temp/sample.jpg"
      }
      att_str=att_str+ '"'+att.nodeName+'": "'+nodevaluses+'",';

    }

}
if(att_str!=null){
  att_str = att_str.slice(0, -1);
  new_ele=new_ele+ '"attr": {';
  new_ele=new_ele+att_str;
    new_ele=new_ele+ '},';
}

if(el.children!=null){

//new_ele["children"]=convert_array_to_json($(el.children).toArray());
var children_str=convert_array_to_json($(el.children).toArray());

new_ele=new_ele+ '"children":';
new_ele=new_ele+children_str;
new_ele=new_ele+ ',';


}
new_ele = new_ele.slice(0, -1);
new_ele=new_ele+"},"
ret_eles=ret_eles+new_ele;
e++;
}
//console.log(nodes);
//console.log(values);
//console.log(new_ele);

//console.log(ret_eles);

});
ret_eles = ret_eles.slice(0, -1);
console.log(ret_eles);
return "["+ret_eles+"]";
}


// FUNC: insertfile | دکمه اضافه کردن فایل
function insertfile() {
var getFile = $('.fileselector').prop('files');
console.log(getFile);
var fileReader = new FileReader();
    fileReader.onload = function () {
      var data = fileReader.result;  // data <-- in this var you have the file data in Base64 format
    };
    fileReader.readAsDataURL(getFile[0]);
    console.log(fileReader);
    var data = {
      base64: fileReader.result ,
      name: getFile[0].name,
      type: getFile[0].type,
    };
    var retdata=send_action_ret("upload", "savefile", data);
    var ajaxResponse = retdata.responseText;
    this.setSrc(ajaxResponse);
}
// FUNC: make_ele_html |  cl"#8B008B"
function make_ele_html(eles) {
  var html_ret=[];
  for (var i = 0; i < eles.length; i++) {
    var ele_create = document.createElement(eles[i]["type"]);
    ele_create.setAttribute("idlist", i);
    //ele_create.setAttribute("style", eles[i]["css"]);
    ele_create.setAttribute("class", eles[i]["class"]);
    //ele_create.setAttribute("onclick", "addblock("+i+")");
    //ele_create.setAttribute("id", "id"+eles[i]["id"]);
    ele_create.setAttribute("draggable", "true");
    ele_create.setAttribute("ondragstart", "drag(event)");
    ele_create.setAttribute("ondrop", "drop(event)");
    ele_create.setAttribute("ondragover", "allowDrop(event)");

    //ele_create.setAttribute("onclick", "modal_edite_item()");
    if(eles[i]["attr"]!=null){
      for (var g = 0; g < Object.keys(eles[i]["attr"]).length; g++) {
        var keyname=Object.keys(eles[i]["attr"])[g];
        var keyvalue= eles[i]["attr"][keyname];
        //console.log(keyname,keyvalue);
        ele_create.setAttribute(keyname, keyvalue);
      }
    }
    var allele;
    if (eles[i]["children"] != null) {
      allele = make_childe_html(eles[i]["children"], i);
    }
    ele_create.innerHTML = eles[i]["text"];
    $(ele_create).append(allele);
    //$(html_ret).append(ele_create);
      html_ret[html_ret.length] =ele_create;
  }
return html_ret;
}

// FUNC: make_childe_html |
function make_childe_html(listchilde, number) {
  var ret = [];
  if (listchilde.length > 0) {
    for (var i = 0; i < listchilde.length; i++) {
      var ele_create = document.createElement(listchilde[i]["type"]);
      ele_create.setAttribute("idlist", number + "-" + i);
      ele_create.setAttribute("style", listchilde[i]["css"]);
      //ele_create.setAttribute("onclick", "modal_edite_item()");
      ele_create.setAttribute("class", listchilde[i]["class"]);

      ele_create.setAttribute("draggable", "true");
      ele_create.setAttribute("ondragstart", "drag(event)");
      ele_create.setAttribute("ondrop", "drop(event)");
      ele_create.setAttribute("ondragover", "allowDrop(event)");

      if(listchilde[i]["attr"]!=null){
        for (var g = 0; g < Object.keys(listchilde[i]["attr"]).length; g++) {
          var keyname=Object.keys(listchilde[i]["attr"])[g];
          var keyvalue= listchilde[i]["attr"][keyname];
          ele_create.setAttribute(keyname, keyvalue);
        }
      }
      var allele;
      if (listchilde[i]["children"] != null) {
        allele = make_childe_html(listchilde[i]["children"], number + "-" + i);
      }
      ele_create.innerHTML = listchilde[i]["text"];
      $(ele_create).append(allele);
      ret[ret.length] = ele_create;
    }
    return ret;
  }



}


// FUNC: drag drop cl"#FFF8DC"|

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  //ev.dataTransfer.setData("text", ev.target.id);
  getitem=$(ev.target).attr("idlist");

}

function drop(ev) {
  ev.preventDefault();



  // var data = ev.dataTransfer.getData("text");
  // ev.target.appendChild(document.getElementById(data));


  var setitem=$(ev.target).attr("idlist");

  if(getitem!=setitem){

//   if( Object.keys(list_ele[setitem]["children"]).length !== 0){
//     var count_childe=list_ele[setitem]["children"].length;
//     list_ele[getitem]["id"]=count_childe;
//     save_item_by_index_object(setitem,get_item_by_index(getitem));
//   list_ele[setitem]["children"].push(get_item_by_index(getitem));
//   //list_ele[getitem]=null;
//
// }else{
//   list_ele[setitem]["children"]=[];
//   list_ele[setitem]["children"].push(get_item_by_index(getitem));
// }
// save_item_by_index_object(setitem,get_item_by_index(getitem));
if(save_item_by_index_object(setitem,get_item_by_index(getitem))==true){
  remove_item_by_index(getitem);
}

}
  load_list_ele();
}
// FUNC:save_item_by_index_object |
function save_item_by_index_object(cur_idlist,save_value) {
  console.log("save_item_by_index_object",cur_idlist,save_value);

  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    for (var i = 1; i < array_cur_idlist.length; i++) {
      //itemselect = itemselect['children'][array_cur_idlist[i]];
      action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
    }

    // list_ele[0]['children'][1]['children'].push(JSON.parse('{"id":0,"type":"button","children":{},"text":"Primary","class":"btn btn-primary w-auto me-1 mb-0","css":null}'));

if(eval(action_str) === undefined){
  return false;
}else{
  if(eval(action_str) === undefined || eval(action_str)['children'] === null || eval(action_str)['children'] === undefined  ){
    console.log("undefined2");
    eval(action_str)['children']=[];
  }

  eval(action_str)['children'].push(JSON.parse(JSON.stringify(save_value)));
  return true;
}


  } else {
    if(list_ele[cur_idlist] === undefined){
      return false;
    }else{
      if(list_ele[cur_idlist]["children"] == null){
        list_ele[cur_idlist]["children"]=[];
      }


       list_ele[cur_idlist]['children'].push(save_value);
    }


  }

  //list_ele[2]['children'].push(save_value);

}
// FUNC: remove_item_by_index |
function remove_item_by_index(cur_idlist) {
  if (cur_idlist.indexOf("-") >= 0) {
    var array_cur_idlist = cur_idlist.split('-');
    var itemselect = list_ele[array_cur_idlist[0]];
    var action_str='list_ele['+array_cur_idlist[0]+']';
    var last;
    for (var i = 1; i < array_cur_idlist.length; i++) {
      //itemselect = itemselect['children'][array_cur_idlist[i]];

      if(i!=array_cur_idlist.length-1){
          action_str=action_str+"['children']["+array_cur_idlist[i]+"]";
      }else{
          action_str=action_str+"['children']";
      }

      last=array_cur_idlist[i];
    }

    eval(action_str+".splice("+last+", 1)");

  } else {

     //list_ele[cur_idlist][typitem]=save_value;
     list_ele.splice(cur_idlist, 1);
  }
}
// FUNC: savehtmlfile cl"#B8860B" | ذخیره فایل
function savehtmlfile(){
  var filename=$(".filename").val();
  var langhtml=$(".langhtml").val();
  var bodycss=$(".bodycss").val();
  var rootstyle=$(".rootstyle").val();
  var headerjs=$(".headerjs").val();
  var footerjs=$(".footerjs").val();
  var pagename=$(".pagename").val();
  var css_string =make_style_file_form_inline(list_ele);
  var font_string =make_css_font();
  $(".editor").html(make_ele_html_without_editor_class(list_ele));
  var html=$(".editor").html();
  var data = {
    filename:filename,
    langhtml:langhtml,
    rootstyle:rootstyle,
    bodycss:bodycss,
    footerjs:footerjs,
    headerjs:headerjs,
    pagename:pagename,
    html: html,
    css: css_string,
    fonts: font_string,
    active_file: active_file
  };
  send_action("html", "save", data);
  load_list_ele();
}
// FUNC: make_zip |
function make_zip() {
  var filename=$(".filename").val();
  var data = {
    filename:filename
  };
  send_action("html", "makezip", data);
}
// FUNC: make_ele_html_without_editor_class |  cl"#8B008B" html بدون کلاس وداده های ویرایشگر
function make_ele_html_without_editor_class(eles) {
  var html_ret=[];
  for (var i = 0; i < eles.length; i++) {
    var ele_create = document.createElement(eles[i]["type"]);
    if(eles[i]["css"]!=null && eles[i]["css"]!=""){
      var new_css=eles[i]["css"];
       new_css = new_css.replace(/img_temp/g, "img");
      //ele_create.setAttribute("style", new_css);
    }
    if(eles[i]["class"]!=null && eles[i]["class"]!=""){
      ele_create.setAttribute("class", eles[i]["class"]);
    }
    //ele_create.setAttribute("onclick", "addblock("+i+")");
    //ele_create.setAttribute("id", "id"+eles[i]["id"]);
    if(eles[i]["attr"]!=null){
      for (var g = 0; g < Object.keys(eles[i]["attr"]).length; g++) {
        var keyname=Object.keys(eles[i]["attr"])[g];
        var keyvalue= eles[i]["attr"][keyname];
        if(keyvalue!=null){
        if(keyname=="src"){
          var filename = keyvalue.split("/").pop();
          var current = keyvalue.substring(0, keyvalue.lastIndexOf('/')) ;
          console.log(filename,current);
          var data = {
            filename: filename ,
            target: "img",
            current:current,
          };
          var retdata=send_action_ret("upload", "copyfile", data);
          var ajaxResponse = retdata.responseText;
          keyvalue=ajaxResponse;
        }
        ele_create.setAttribute(keyname, keyvalue);
      }
      }
    }
    var allele;
    if (eles[i]["children"] != null) {
      allele = make_ele_html_without_editor_class(eles[i]["children"], i);
    }
    ele_create.innerHTML = eles[i]["text"];
    $(ele_create).append(allele);
    //$(html_ret).append(ele_create);
      html_ret[html_ret.length] =ele_create;
  }
return html_ret;
}

// FUNC: make_style_file_form_inline |  cl"#8B008B" ساخت فایل استایل های داخل المنت ها
function make_style_file_form_inline(eles,fathername=null) {
  var html_ret="";
  for (var i = 0; i < eles.length; i++) {
    //console.log(eles[i]["css"],eles[i]["class"],eles[i]["type"]);
    //var array_thisclass=eles[i]["class"].split(" ");
    var thisclass=eles[i]["class"];
    thisclass=thisclass.trim();
    if(thisclass.length >0){
    thisclass = thisclass.replace(/\s/g, '.');
  }
    var thistagname=eles[i]["type"].toLowerCase();
    thisclass = thisclass.replace(/\s/g, '');
    thistagname = thistagname.replace(/\s/g, '');
    if(thisclass.length >0){
      var tageditem="."+thisclass;
    }else{
      var tageditem=thistagname;
    }
    //console.log(tageditem);
    if(fathername!=null){
      tageditem=fathername +" > "+ tageditem;
    }

//console.log(tageditem);



var allele ="";
    if (eles[i]["children"] != null && eles[i]["children"].length > 0) {

      allele =allele+ make_style_file_form_inline(eles[i]["children"],tageditem)+"\n";
      //console.log(allele);
      }
      var newtag="";

if(eles[i]["css"]!="" && eles[i]["css"]!=null && Object.keys(eles[i]["css"]).length !== 0 ){
   newtag=""+tageditem+"{";
   var data=eles[i]["css"];
   $.each(data, function(key, val) {

     newtag=newtag+key+":"+val+";";
});
  //newtag=newtag+eles[i]["css"];
  newtag=newtag+"}"+"\n";
}

if(eles[i]["csshover"]!="" && eles[i]["csshover"]!=null && Object.keys(eles[i]["csshover"]).length !== 0 ){
   newtag=newtag+""+tageditem+":hover{";
   var data=eles[i]["csshover"];
   $.each(data, function(key, val) {

     newtag=newtag+key+":"+val+";";
});
  //newtag=newtag+eles[i]["css"];
  newtag=newtag+"}"+"\n";
}


  if (eles[i]["children"] != null && eles[i]["children"].length > 0) {
    newtag=newtag+allele;
  }
  html_ret=html_ret+newtag;

  }
  console.log(html_ret);
  html_ret=html_ret.replace(/(\r\n|\n|\r)/gm, "");
return html_ret;
}

// FUNC: send_action |
function send_action(method, action, data) {
  // $(".ldsellipsis").css("display", "");
  var form_data = new FormData();

  for (var i = 0; i < Object.keys(data).length; i++) {

    var objkey = Object.keys(data);

    var dir = datajs.siteurl;

    //

    if(typeof(data[objkey[i]])=="object"){
      var arry_data=data[objkey[i]];
      for (var e = 0; e < arry_data.length; e++) {
        form_data.append(objkey[i]+"[]", JSON.stringify(arry_data[e]));
        //console.log(arry_data[e]);
        //console.log(JSON.stringify(arry_data[e]));
      }

    }else{
    form_data.append(objkey[i], data[objkey[i]]);
    }

  }
  form_data.append('method', method);
  form_data.append('action', action);
  $.ajax({
    url: dir + "action.php",
    type: "POST",
    cache: false,
    contentType: false,
    processData: false,
    crossDomain: true,
    timeout: 30000,
    data: form_data
  }).done(function(e) {
    var retdata = e;

setTimeout(
  function()
  {
  // $(".ldsellipsis").css("display", "none");
}, 5000);

  callback_data(retdata, method, action,form_data.entries());
  }).always(function(e) {
  });
}
// FUNC: callback_data |
function callback_data(response, method, action,form_data=null) {
  if(form_data!=null){
    var data_array={};
    for(var pair of form_data) {
   data_array[pair[0]]=pair[1];
 }
  }
  if (method == "html") {
    // console.log(data_array);
    if (action == "save") {
      //console.log(response);
      Swal.fire(response);

  }
  if (action == "makezip") {
    //console.log(response);
    Swal.fire(response);

}
}
if (method == "upload") {
  console.log(data_array);
  if (action == "saveimg") {
    console.log(response);

}
}
}
// FUNC: send_action_ret |
function send_action_ret(method, action, data) {
  // $(".ldsellipsis").css("display", "");
  var form_data = new FormData();

  for (var i = 0; i < Object.keys(data).length; i++) {

    var objkey = Object.keys(data);

    var dir = datajs.siteurl;

    //
    form_data.append(objkey[i], data[objkey[i]]);
  }
  form_data.append('method', method);
  form_data.append('action', action);
  return $.ajax({
    url: dir + "action.php",
    type: "POST",
    cache: false,
    contentType: false,
    processData: false,
    crossDomain: true,
    timeout: 30000,
    data: form_data,
    async: !1,
    error: function() {
            alert('Error occured');
        }
  });
}
// FUNC:reloadStylesheets |
function reloadStylesheets() {
    var queryString = '?reload=' + new Date().getTime();
    $('link[rel="stylesheet"]').each(function () {
        this.href = this.href.replace(/\?.*|$/, queryString);
    });
}



function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  // if (document.getElementById(elmnt.id + "header")) {
  if (elmnt.querySelector('.mover')) {
    /* if present, the header is where you move the DIV from:*/
    // document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
    elmnt.querySelector('.mover').onmousedown = dragMouseDown;
  } else {
    /* otherwise, move the DIV from anywhere inside the DIV:*/
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
    // get the mouse cursor position at startup:
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    // set the element's new position:
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    /* stop moving when mouse button is released:*/
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
