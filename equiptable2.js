$(document).ready( function () {
    $('#myTable').DataTable({
        columnDefs: [
          { orderable: false, targets: 1}  
          ,{ orderable: false, targets: 8}
          ,{ orderable: false, targets: 9}
        //   ,{ visible: false, targets: 15}
        ],
        order: [[0, 'asc']],
        "pageLength": 25
      });

    $('input:radio[name=slot]').change(function() {
        $('#myTable').DataTable().columns(1).search(this.value).draw();
    });
} );