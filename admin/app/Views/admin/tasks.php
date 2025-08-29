<section class="breadcrumb__area include-bg pt-150 pb-150 breadcrumb__overlay"
    data-background="/assets/img/breadcrumb/breadcrumb-bg-1.jpg">
    <div class="container">
        <div class="row">
            <div class="col-xxl-12">
                <div class="breadcrumb__content p-relative z-index-1">
                    <h3 class="breadcrumb__title mb-20">All Tasks</h3>
                    <div class="breadcrumb__list">
                        <span class="sub-page-black"><a href="/admin/">Admin</a></span>
                        <span class="dvdr"><i class="fa fa-angle-right"></i></span>
                        <span class="sub-page-black">Tasks</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
<!-- breadcrumb-area-end -->

<div class="container pt-50 pb-50">


    <?= session()->get('flash_response'); ?>
    <div class=" table-responsive" style="overflow:auto">
        <table class="table table-striped">
            <thead>
                <tr>
                    <th>S/N</th>
                    <th>Title</th>
                    <th>Reward</th>
                    <th>Type</th>
                    <th>URL</th>
                    <th>Icon</th>
                    <th>Time</th>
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
                       echo '<tr id="row'.$rs->taskID.'"><td>'.$i.'</td>
                            
                            <td>'.$rs->title.'</td>
                            <td>'.number_format($rs->reward).' AZR</a></td>
                            <td>'.$rs->type.'</td>
                            <td>'.$rs->url.'</td>
                            
                            <td><img src="/'.$rs->icon.'" style="width:60px" class="rounded"></td>
                            <td style="min-width:100px">'.date('d-M',$rs->time).'</td>
                            
                            <td><div class="badge badge-danger" onclick="del(\''.$rs->taskID.'\')"><i class="fa fa-trash"></i> Delete</div></td>
                            </tr>';
                            }
                        }
                        
                        ?>
            </tbody>
        </table>
    </div>
</div>

<script>



function del(id) {

    if (confirm("WAIT!!!! ARE YOU SURE YOU WANT TO DELETE THIS TASK? ")) {

        var xhttp = new XMLHttpRequest();
        xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            
            var obj = jQuery.parseJSON(this.responseText);
            if (obj.success) {
                   $('#row'+id).hide();
              
            } else {
                alert('An unexpected error occured, please contact developer');

            }
        }
    };
    xhttp.open("POST", "/admin/delete_task", true);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    xhttp.send("id=" + id);
    }
}

</script>