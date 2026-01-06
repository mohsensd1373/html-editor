<?php
chmod("export",0770);
chmod("export/css",0770);
if(isset($_POST)){
  if (isset($_POST['method'])) {
    if ($_POST['method']=="html") {
      if ($_POST['action']=="save") {
        remove_all_file();
        $html=$_POST['html'];
        if(isset($_POST['active_file'])){
        $activefile=($_POST['active_file']);
        }
$thispage_css=null;
$thispage_hjs=null;
$thispage_fjs=null;
         if(isset($_POST['rootstyle'])){
         $thispage_css.=$_POST['rootstyle']."\n";
         }
        if(isset($_POST['bodycss'])){
        $thispage_css.='body{'.($_POST['bodycss']).'}'."\n";
        }

        if(isset($_POST['fonts'])){
        $thispage_css.=($_POST['fonts'])."\n";
        }

        if(isset($_POST['css'])){
        $thispage_css.=($_POST['css'])."\n";
        }


        if(isset($_POST['footerjs'])){
          $thispage_fjs=$_POST['footerjs']."\n";
        }
        if(isset($_POST['headerjs'])){
          $thispage_hjs=$_POST['headerjs']."\n";
        }



        $css_html="";
        $js_h_html="";
        $js_f_html="";
        $html_s='<!DOCTYPE html>'."\n";
        $html_s.='<html lang="'.$_POST['langhtml'].'">'."\n";
        $html_s.='<head>'."\n";
        $html_s.='<title>'.$_POST['pagename'].'</title>'."\n";
        if(isset($_POST['active_file'])){

        for ($i=0; $i <count($activefile) ; $i++) {
          $this_item=json_decode($activefile[$i]);
          if($this_item->type=="css_temp"){
            $css_html.='<link  rel="stylesheet" href="css/'.$this_item->name.'" type="text/css" />'."\n";
            copy_file_to($this_item->type,"css",$this_item->name);
          }
          if($this_item->type=="js_temp"){
            $js_h_html.=' <script  src="js/'.$this_item->name.'"></script>'."\n";
            copy_file_to($this_item->type,"js",$this_item->name);
          }
          if($this_item->type=="font_temp"){
            copy_file_to($this_item->type,"fonts",$this_item->name);
          }
        }
      }
      if($thispage_css!=null){
        writefile("export/css/thispage.css",$thispage_css);
        $css_html.='<link  rel="stylesheet" href="css/thispage.css" type="text/css" />'."\n";
      }





        $html_s.=$css_html;
        $html_s.=$js_h_html;
        if($thispage_hjs!=null){
          writefile("export/js/jshead.js",$thispage_hjs);
          $html_s.='<script  src="js/jshead.js"></script>'."\n";
        }
        $html_s.='</head>'."\n";
        $html_s.='<body>'."\n";
        $html_s.=$html."\n";
        $html_s.='</body>'."\n";

        if($thispage_fjs!=null){
          writefile("export/js/jsfoot.js",$thispage_fjs);
          $html_s.='<script  src="js/jsfoot.js"></script>'."\n";
        }

        $html_s.='</html>'."\n";


if (!isset($_POST['filename']) || $_POST['filename']==null) {
  $_POST['filename']="index";
}
        $myfile = fopen("export/".$_POST['filename'].".html", "w") or die("Unable to open file!");
        fwrite($myfile, $html_s);
        fclose($myfile);

      }

      if ($_POST['action']=="makezip") {
        if (!isset($_POST['filename']) || $_POST['filename']==null) {
            echo "please name file";
        }else{
          make_zip($_POST['filename']);
          echo "archive/".$_POST['filename'].".zip";
        }
        

      }

    }

    if ($_POST['method']=="upload") {
      if ($_POST['action']=="savefile") {
        $data=$_POST['base64'];
        $name=$_POST['name'];
        $namelist=explode(".",$name);
        $type=$_POST['type'];
        $typelist=explode("/",$type);
        //$data = 'data:image/png;base64,AAAFBfj42Pj4';
        list($type, $data) = explode(';', $data);
        list(, $data)      = explode(',', $data);
        $data = base64_decode($data);
        $ret=file_put_contents($typelist[1].'_temp/'.$typelist[1].'/'.$namelist[0].".".$typelist[1], $data);
        echo  $typelist[1].'_temp/'.$typelist[1].'/'.$namelist[0].".".$typelist[1];
      }
      if ($_POST['action']=="copyfile") {
        $current=$_POST['current'];
        $target=$_POST['target'];
        $name=$_POST['filename'];
        $ret=copy_file_to($current,$target,$name);
        echo $target."/".$name;
      }

    }

      if ($_POST['method']=="folder") {
        if ($_POST['action']=="get_file_folder") {
          $path    =$_POST['folder'];
          $files = scandir($path);
          $files = array_diff(scandir($path), array('.', '..'));
          echo json_encode($files);
        }

      }

  }
}


function copy_file_to($mainfolder,$target_folder,$filename){
  //echo "export/".$target_folder;
  @mkdir(dirname("export/".$target_folder), 0777, true);
  //echo $mainfolder."/".$filename.":::::"."export/".$target_folder."/".$filename;
  copy($mainfolder."/".$filename, "export/".$target_folder."/".$filename);
}

function writefile($folder_name,$mtn){

  $myfile = fopen($folder_name, "w") or die("Can't create file");
  fwrite($myfile, $mtn);
  fclose($myfile);
}

function remove_all_file(){
  $files = glob('export/img/*'); // get all file names
  foreach($files as $file){ // iterate files
    if(is_file($file)) {
      unlink($file); // delete file
    }
  }
  $files = glob('export/css/*'); // get all file names
  foreach($files as $file){ // iterate files
    if(is_file($file)) {
      unlink($file); // delete file
    }
  }
  $files = glob('export/js/*'); // get all file names
  foreach($files as $file){ // iterate files
    if(is_file($file)) {
      unlink($file); // delete file
    }
  }
  $files = glob('export/fonts/*'); // get all file names
  foreach($files as $file){ // iterate files
    if(is_file($file)) {
      unlink($file); // delete file
    }
  }

  $files = glob('export/*'); // get all file names
  foreach($files as $file){ // iterate files
    if(is_file($file)) {
      unlink($file); // delete file
    }
  }


}

function make_zip($filename)
{
  // Get real path for our folder
$rootPath = realpath('export');

// Initialize archive object
$zip = new ZipArchive();
$zip->open('archive/'.$filename.'.zip', ZipArchive::CREATE | ZipArchive::OVERWRITE);

// Create recursive directory iterator
/** @var SplFileInfo[] $files */
$files = new RecursiveIteratorIterator(
    new RecursiveDirectoryIterator($rootPath),
    RecursiveIteratorIterator::LEAVES_ONLY
);

foreach ($files as $name => $file)
{
    // Skip directories (they would be added automatically)
    if (!$file->isDir())
    {
        // Get real and relative path for current file
        $filePath = $file->getRealPath();
        $relativePath = substr($filePath, strlen($rootPath) + 1);

        // Add current file to archive
        $zip->addFile($filePath, $relativePath);
    }
}

// Zip archive will be created only after closing object
$zip->close();
}
 ?>
