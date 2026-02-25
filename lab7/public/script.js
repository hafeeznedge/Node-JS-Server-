async function loadProperties(){

    const res = await fetch("/api/properties");
    const data = await res.json();

    const list = document.getElementById("list");
    list.innerHTML="";

    data.forEach(p=>{
        list.innerHTML+=`
        <div class="card">
        <h3>${p.title}</h3>
        <p>💰 ${p.price}</p>
        <p>📍 ${p.location}</p>
        </div>`;
    });
}

async function addProperty(){

    const title=document.getElementById("title").value;
    const price=document.getElementById("price").value;
    const location=document.getElementById("location").value;

    await fetch("/api/add",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            id:Date.now(),
            title,
            price,
            location
        })
    });

    loadProperties();
}

loadProperties();