function checkDiscount() {
   let budget = document.getElementById("none!").value;
    let displs = budget * .2;

    document.getElementById("checkDiscountBtn").innerHTML = `
    <div id="brands" class="container">
            <p>Recommended Brands:</p>
            <button type="button" class="btn btn-outline-info">Acer</button>
            <button type="button" class="btn btn-outline-info">Asus</button>
            <button type="button" class="btn btn-outline-info">Lenovo</button>
            <br>
            <div id="ED">
            Eligible Discount: <button type="button" class="btn btn-info">14000.00</button>
            </div>
        </div>';`
}

function showStoreLocation() {
   let budget = document.getElementById("SL").value;

    document.getElementById("showStoreLocation").innerHTML = `
        <div id="SL" class="container">
            <img id="vlogo" src="Vlogo.png" alt="Description of the image">
            <hr>
            <p>Predator Store (by ACER)	3rd Floor, The Annex, SM City North EDSA,Quezon City</p>
            <p>Acer Concept Store (GH Mall, Greenhills)	4F GH Mall Greenhills Shopping Center, San Juan, Metro Manila</p>
            <p>Asus Concept Store (GH Mall, Greenhills)	4F GH Mall Greenhills Shopping Center, San Juan, Metro Manila</p>
            <p>HP Concept Store (GH Mall, Greenhills)	4F GH Mall Greenhills Shopping Center, San Juan, Metro Manila</p>
            <p>VillMan (GH Mall, Greenhills)	4F GH Mall Greenhills Shopping Center, San Juan, Metro Manila</p>
        </div>`;
}