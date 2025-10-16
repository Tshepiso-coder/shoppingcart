document.getElementById("receipt").style.display= "none";
var nums = [1, 2, 3, 4];
var items = ["Coke", "Kit Kat", "Bar One", "Fanta"];
var prices = [7.5, 9.5, 8.5, 7.5];
var quantities = [0, 0, 0, 0];
var totals = [0.0, 0.0, 0.0, 0.0];
var totalOrderAmt = 0;
var receipt = document.getElementById("receipt"); 

document.getElementById("checkout").addEventListener("click", checkOut);

function add_selection(x) {
    console.log(x);
    quantities[x] = quantities[x] + 1;
    totals[x] = prices[x] * quantities[x];
    totalOrderAmt += prices[x];
    document.getElementById("receipt").style.display= "none";
    display_all();
   
}

function remove_selection(x) {
    console.log(x);
    if (quantities[x] > 0) {
    quantities[x] = quantities[x] - 1;
    totals[x] = prices[x] * quantities[x];
    totalOrderAmt -= prices[x];
    document.getElementById("receipt").style.display= "none";
    } else {
        alert(items[x] + " is currently not in your cart");
    }
    
    display_all();
}

function display_all() {

    var myTable = "<table><th style='width: 100px; color: black; text-align: right;'>Num</th>";
    myTable += "<th style='width: 100px; color: black; text-align: right;'>Item</th>";
    myTable += "<th style='width: 100px; color: black; text-align: right;'>Price</th>";
    myTable += "<th style='width: 100px; color: black; text-align: right;'>Quantity</th>";
    myTable += "<th style='width: 100px; color: black; text-align: right;'>Total</th>";
    myTable += "<th style='width: 100px; color: black; text-align: right;'>Add</th>";
    myTable += "<th style='width: 100px; color: black; text-align: right;'>Remove</th>";

    for (i = 0; i < items.length; i++) {
        myTable += "<tr><td style='width: 100px; text-align: right;'>" + nums[i] + "</td>";
        myTable += "<td style='width: 100px; text-align: right;'>" + items[i] + "</td>";
        myTable += "<td style='width: 100px; text-align: right;'>" + prices[i] + "</td>";
        myTable += "<td style='width: 100px; text-align: right;'>" + quantities[i] + "</td>";
        myTable += "<td style='width: 100px; text-align: right;'>" + totals[i] + "</td>";
        myTable += "<td><button onclick='add_selection(" + i + ")'>Add</button></td>";
        myTable += "<td><button onclick='remove_selection(" + i + ")'>Remove</button></td></tr>";
    }

    myTable += "</table>";
  
    document.getElementById("demo").innerHTML = myTable;

}

window.onload = function() {
    display_all(); 
    

}

function checkOut() {

    if (totalOrderAmt === 0) {
        return;
    }
    document.getElementById("receipt").style.display= "grid";
    receipt.style.borderWidth = "1px";
    receipt.innerHTML = "<span><b>Item</b></span><span class='fixed-format'><b>Qty</b></span><span class='fixed-format'><b>Price</b></span>";
        for (var i = 0; i < items.length; i++) {
        if (quantities[i] > 0) {
            writeReceipt(i)
        }
    }
    receipt.innerHTML += "<span></span><span class='fixed-format'></span><span class='fixed-format'>-------</span>"
    receipt.innerHTML += "<span></span><span class='fixed-format'>Subtotal</span><span class='fixed-format'>" + totalOrderAmt.toFixed(2) + "</span>";
    receipt.innerHTML += "<span></span><span class='fixed-format'>VAT</span><span class='fixed-format'>" + (totalOrderAmt * 0.15).toFixed(2) + "</span>";
    receipt.innerHTML += "<span></span><span class='fixed-format'>Total</span><span class='fixed-format'>" + (totalOrderAmt*1.15).toFixed(2) + "</span>"

}
 
function writeReceipt(x) {
    receipt.innerHTML += "<span>" + items[x] + "</span>";
    receipt.innerHTML += "<span class='fixed-format'>" + quantities[x] + "</span>";
    receipt.innerHTML += "<span class='fixed-format'>" + (prices[x] * quantities[x]).toFixed(2) + "</span>";
}