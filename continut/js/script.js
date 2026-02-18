function dateAndTime(){

    var dt = new Date();

    document.getElementById('time').innerHTML = dt.toLocaleTimeString();

    setInterval(myTimer, 1000);
    function myTimer() {
    const d = new Date();
    document.getElementById("time").innerHTML = d.toLocaleTimeString();
    }

    window.navigator.geolocation.getCurrentPosition(success);
    document.getElementById("system-info").innerHTML =  navigator.platform;
    document.getElementById("browser-info").innerHTML = navigator.appCodeName + navigator.appVersion.substring(0, 4);

    loadCanvas();
}

function success(pos) {
    document.getElementById("current-location").innerHTML =  pos.coords.latitude + " " + pos.coords.longitude;
}

function loadCanvas(){

    var canvas2 = document.getElementById("canvasReact");

    canvas2.addEventListener('mousedown', (e) => { getCursorPosition(canvas2, e); });

    var click = false;
    var coord1X, coord1Y, coord2X, coord2Y;

    function getCursorPosition(canvas, event) {
        const rect = canvas.getBoundingClientRect();

        const xB = event.clientX - rect.x;
        const yB = event.clientY - rect.y;
        
        var ctx = canvas.getContext("2d");
        ctx.lineWidth = 1;
        ctx.beginPath();

        if(click == false)
        {
            coord1X = xB;
            coord1Y = yB;
            click = true;
        }
        else
        {
            coord2X = xB;
            coord2Y = yB;

            if(coord1X > coord2X)
            {
                aux = coord1X;
                coord1X = coord2X;
                coord2X = aux;
            }

            if(coord1Y > coord2Y)
            {
                aux = coord1Y;
                coord1Y = coord2Y;
                coord2Y = aux;
            }

            ctx.strokeStyle = document.getElementById("lineColor").value;
            ctx.fillStyle = document.getElementById("fillColor").value;
            ctx.rect(coord1X, coord1Y, Math.abs(coord2X-coord1X), Math.abs(coord2Y-coord1Y));
            ctx.fill();
            ctx.stroke();
            click = false;
        }
    }
}

function addRow()
{
        let tableRef = document.getElementById("addInTable");
        let newRow = tableRef.insertRow(document.getElementById("addRowNr").value);
      
        var n = document.getElementById("addInTable").rows[0].cells.length;
        for(var i=0 ; i<n ; i++)
        {
            let newCell = newRow.insertCell(i);
            newCell.style.backgroundColor = document.getElementById("tableColor").value;
            var text = document.createTextNode("");
            newCell.appendChild(text);
        }
}

function addCol(){
    
        let tableRef = document.getElementById("addInTable");
        let newCol = tableRef.insertRow(document.getElementById("addRowNr").value);
}

function schimbaContinut(resursa, jsFisier,  jsFunctie)
{
    var xhttp;
    if (window.XMLHttpRequest) {
        xhttp = new XMLHttpRequest();
        /* onreadystatechange, onload, onerror */
        xhttp.onreadystatechange =
        function() {
            if (xhttp.readyState == 4 && xhttp.status == 200) {
                document.getElementById("continut").innerHTML = this.responseText;
                if (jsFisier) {
                    var elementScript = document.createElement('script');
                    elementScript.onload = function () {
                    console.log("hello");
                    if (jsFunctie) {
                    window[jsFunctie]();
                    }
                    };
                    elementScript.src = jsFisier;
                    document.head.appendChild(elementScript);
                    } else {
                    if (jsFunctie) {
                    window[jsFunctie]();
                    }
                    }
            }
        }
        xhttp.open("GET", resursa + '.html', true);
        xhttp.send();
    }
}