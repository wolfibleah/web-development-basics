function incarcaPersoane(){
    var xhttp;
    if (window.XMLHttpRequest) {
        xhttp = new XMLHttpRequest();
        /* onreadystatechange, onload, onerror */
        xhttp.onreadystatechange =
        function() {
            if (xhttp.readyState == 4 && xhttp.status == 200) {
                var parser = new DOMParser();
                var x = parser.parseFromString(xhttp.responseText,"application/xml");

                var table = document.createElement("table");
                let newRow = table.insertRow(-1);
             
                var list =['Nume','Prenume','Varsta','Telefon','Experienta','Mail','Adresa','Strada'];
                for(var i=0; i<list.length; i++)
                {
                    var cell = newRow.insertCell(-1);
                    var text = document.createTextNode(list[i]);

                    cell.appendChild(text);
                }
                
                var persoane = x.childNodes;
                var persoana = persoane[0].childNodes;
                console.log(persoana);
                for(var i=0; i<persoana.length; i++)
                {
                    if(persoana[i].nodeType == 3)
                        persoana[i].remove();
                    else
                    {   
                        newRow = table.insertRow(-1);
                        var data = persoana[i].childNodes;
                        for(var j=0;j<data.length; j++)
                        {
                            if(data[j].nodeType == 3 )
                                data[j].remove();
                            else if(data[j].childNodes.length == 1) {
                                var newCell = newRow.insertCell(-1);
                                text = document.createTextNode(data[j].childNodes[0].nodeValue);

                                newCell.appendChild(text);
                            }
                            else{
                                var data2 = data[j].childNodes;
                                var sir = "";
                                for(var k=0;k<data2.length; k++){
                                    sir += data2[k].childNodes[0].nodeValue + ", ";
                                }
                                newCell =newRow.insertCell(-1);
                                text=document.createTextNode(sir);

                                newCell.appendChild(text);
                            }
                        }
                    }
                }
                document.getElementById("continut").removeChild(document.getElementById("continut").childNodes[0]);
                document.getElementById("continut").appendChild(table);


            }
        }
        xhttp.open("GET", '/resurse/persoane.xml', true);
        xhttp.send();
    }
}