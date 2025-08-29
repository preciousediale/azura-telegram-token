<script src="/a_assets/exporter/jquery.min.js"></script>
<script src="/a_assets/exporter/jszip.min.js"></script>
<script src="/a_assets/exporter/kendo.all.min.js"></script>
<script src="/a_assets/vendor/jquery/jquery.min.js"></script>
<script src="/a_assets/vendor/bootstrap/js/bootstrap.bundle.min.js"></script>
<script src="/a_assets/js/script.js"></script>
<script src="/a_assets/js/table2Excel.js"></script>
<script src="/a_assets/js/print.js"></script>


<!--

    <script src=" https://cdn.datatables.net/1.10.25/js/jquery.dataTables.min.js"></script> 
  <script src="https://cdn.datatables.net/buttons/1.7.1/js/dataTables.buttons.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.1.3/jszip.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.53/pdfmake.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.53/vfs_fonts.js"></script>
    <script src="https://cdn.datatables.net/buttons/1.7.1/js/buttons.html5.min.js"></script>
-->





<script>
function ExportPDF(name) {
    setPdfProperties();

    kendo.drawing
        .drawDOM("#myCanvas", {
            paperSize: "A4",
            margin: {
                top: "1cm",
                bottom: "1cm",
                left: "1cm"
            },
            scale: 0.7,
            height: 500
        })
        .then(function(group) {
            kendo.drawing.pdf.saveAs(group, name + '-' + (Math.random() * 5000) + ".pdf")
            restoreProperties();

        });


}
</script>
</body>

</html>