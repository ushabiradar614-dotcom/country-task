const cl = console.log;

const countriesRow = document.getElementById("countriesRow");
const loader = document.getElementById("loader")


const BASE_URL =`https://restcountries.com/v3.1/all`;


function snackBar(title,icon){
    Swal.fire({
        title,
        icon,
        timer:3000
    })
}

function toggleSpinner(flag){
   if(flag){
     loader.classList.remove("d-none")
   }else{
    loader.classList.add("d-none")
   }
}


async function fetchAllCountries(){
    toggleSpinner(true)
    try{
        let COUNTRY_URL = `${BASE_URL}/?fields=name,cca2,flags,region`;

       let res = await fetch(COUNTRY_URL,{
            method:"GET",
            body:null,
            headers:{
                Auth:"Token from LS",
                "content-type":"application/json"
            }
        })

        let countries = await res.json()
        let codeObj = {};
        countries.forEach(v=>{
            codeObj[v.cca3] = v.name.common;
        });

        localStorage.setItem("code",JSON.stringify(codeObj))

        if(!res.ok){
            throw new Error(`something went wrong!!!!`)
        }

            countries.map(c => {
            //console.log(c);
            const col = document.createElement('div');
            col.className = `col-12 col-sm-6 col-md-4 col-lg-3 mb-3 d-flex `
            col.innerHTML = `<div class="card flex-fill shadow-sm" role="button" data-code="${c.cca2}">
                                    <img src="${c.flags.png}" alt="${c.flags.alt}" title="${c.flags.alt}">
                                <div class="card-body m-0">
                                    <h5> ${c.name.common || c.name.official}</h5>
                                    <p><small>code: <span class="fw-bold">${c.cca2}</p>
                                </div>
                            </div>`

           col.addEventListener("click",()=>{
            window.location.href = `country.html?code="${c.cca2}"`;
           })                 
        
           countriesRow.append(col);

        });
    }
    catch(err){
        snackBar(err,"error")
    }
    finally{
        toggleSpinner(false)
    }
}

 fetchAllCountries()

