<section class="breadcrumb__area include-bg pt-150 pb-150 breadcrumb__overlay" data-background="/assets/img/breadcrumb/breadcrumb-bg-1.jpg">
   <div class="container">
      <div class="row">
         <div class="col-xxl-12">
            <div class="breadcrumb__content p-relative z-index-1">
               <h3 class="breadcrumb__title mb-20">Active Users</h3>
               <div class="breadcrumb__list">
                  <span class="sub-page-black"><a href="/admin/">Admin</a></span>
                  <span class="dvdr"><i class="fa fa-angle-right"></i></span>
                  <span class="sub-page-black">Active Users</span>
               </div>
            </div>
         </div>
      </div>
   </div>
</section>
<!-- breadcrumb-area-end -->

<div class="container pt-50 pb-50">


    <form action="">
        <div class="row">
            <div class="col-md-3"></div>
            <div class="col-md-6">
            
                <div class="input-group mb-3">
                    <input type="text" class="form-control main-border bg-white" required name="s" placeholder="Search User">
                    <div class="input-group-append">
                        <button class="tp-btn btn btn-success" type="submit"><i class="fa fa-search"></i>
                            Search</button>
                    </div>
                </div>
                <?php
                if($search!=''){
                    echo '<div class="text-center mb-3">Search for: <b>'.$search.'</b> - Found <b>'.count($result).' result</b></div>';
                }
                ?>
            </div>
            <div class="col-md-3"></div>
        </div>
    </form>
    <div class=" table-responsive mb-4" style="overflow:auto">
    <?=session()->get('flash_response');?>
    <form action="" id="myForm" method="post">
        <table class="table table-striped">
            <button class="btn btn-sm btn-danger" type="button" onclick="deleteUsers()"><i class="fa fa-trash"></i> Delete Selected</button>
            <input type="hidden" value="delete" name="delete">
            <thead>
                <tr><th><input type="checkbox" onclick="toggleCheckbox()" id="checkboxToggler"/></th>
                    <th>S/N</th>
                    <th>TG Username</th>
                    <th>TG ID</th>
                    <th>Earned</th>
                    <th>Current Streak</th>
                    <th>Completed Streaks</th>
                    <th>Created</tsh>                    
                    <!--<th>Edit</th>-->
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
            <?php
                      if(count($result)==0){
                            echo '<tr><td colspan="12" class="text-center">No result found</td></tr/>';
                        }
                        else{
                       $i=0;
                       foreach($result as $rs) {
                        $i++;
                       echo '<tr>
                            <td><input class="check" type="checkbox" name="users[]" value="'.$rs->id.'"/></td>
                            <td>'.$i.'</td>
                            <td>'.$rs->tgusername.'</td>
                            <td>'.$rs->tgID.'</td>
                            <td>'.number_format($rs->balance).' AZR</td>
                            <td>'.$rs->streaks.'/10</td>
                            <td>'.$rs->cstreaks.' cycle</td>
                            <td>'.date('d-m',$rs->time).'</td>
                            <!--<td><a href="/admin/edit?id='.$rs->id.'" class="text-primary">Edit <i class="fa fa-pen"></i></a></td>-->
                            <td style="min-width:100px"> ';
                             if($rs->active==1){
                                echo '<div id="'.$rs->id.'del" class="text-success" onclick="delUser(\''.$rs->id.'\',\'1\')"><i class="fa fa-check-circle"></i>  Restore</div>';
                                }
                                else if($rs->active==0){    
                                    echo '<div id="'.$rs->id.'del" class="text-danger" onclick="delUser(\''.$rs->id.'\',\'0\')"><i class="fa fa-times-circle"></i>  Block</div>';
                                    }
                            echo '
                            </td>
                            </tr>';

                            }
                        }
                        
                        ?>
            </tbody>
            
        </table>
    </form>
        
    </div>
    <?=$pager->links();?>
</div>

<script>
function toggleCheckbox(){

    let checkboxes=document.querySelectorAll('.check');
    let checker=document.getElementById('checkboxToggler').checked
    checkboxes.forEach(function(checkbox){
        if(checker==true){
            checkbox.checked=true;
        }
        else{
            checkbox.checked=false;
        }
    })

}
function deleteUsers(){
    if(confirm('Are you sure you want to delete the selected users?')){
        document.getElementById('myForm').submit()
    }
}



function delUser(id, type) {

var text = '';
if (type == 1) {
    text = 'restore';
} else {
    text = 'block';
}
if (confirm("Are you sure you want to " + text + " this user")) {
    processBlock(id, type);
}
}





function processBlock(id, type) {

    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {

        var obj = jQuery.parseJSON(this.responseText);
        if (obj.success) {
            if (type == 0) {
                $('#' + id + 'del').html(
                    '<span class="text-success"><i class="fa fa-check-circle"></i> Restore</span>');
                $('#' + id + 'del').attr('onClick', "delUser('" + id + "','1')");
            } else {

                $('#' + id + 'del').html(
                    '<span class="text-danger"><i class="text-danger fa fa-times-circle"></i> Block</span>'
                    );
                $('#' + id + 'del').attr('onClick', "delUser('" + id + "','0')");

            }
        } else {
            alert('An unexpected error occured, please contact developer');

        }
    }
};
xhttp.open("POST", "/admin/block_user", true);
xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
xhttp.send("id=" + id + '&type=' + type);
}


</script>