const usuarios = [{"id":1,"first_name":"Durand","last_name":"Ranfield","email":"dranfield0@infoseek.co.jp","gender":"Polygender","ip_address":"104.209.141.232"},
{"id":2,"first_name":"Creighton","last_name":"Offield","email":"coffield1@purevolume.com","gender":"Male","ip_address":"180.41.19.62"},
{"id":3,"first_name":"Rafferty","last_name":"Mahady","email":"rmahady2@loc.gov","gender":"Male","ip_address":"130.118.3.30"},
{"id":4,"first_name":"Jeff","last_name":"Dolan","email":"jdolan3@google.co.uk","gender":"Male","ip_address":"22.202.142.53"},
{"id":5,"first_name":"May","last_name":"Woodwing","email":"mwoodwing4@senate.gov","gender":"Female","ip_address":"239.101.237.95"},
{"id":6,"first_name":"Sioux","last_name":"Roebuck","email":"sroebuck5@wikimedia.org","gender":"Female","ip_address":"233.25.154.148"},
{"id":7,"first_name":"Coriss","last_name":"Benardette","email":"cbenardette6@unicef.org","gender":"Female","ip_address":"98.112.152.120"},
{"id":8,"first_name":"Roderich","last_name":"Camier","email":"rcamier7@google.com.au","gender":"Male","ip_address":"168.144.94.60"},
{"id":9,"first_name":"Wayne","last_name":"Brotherhed","email":"wbrotherhed8@microsoft.com","gender":"Male","ip_address":"168.98.58.128"},
{"id":10,"first_name":"Lulu","last_name":"Webborn","email":"lwebborn9@amazon.com","gender":"Female","ip_address":"34.24.10.32"},
{"id":11,"first_name":"Cristal","last_name":"Pollett","email":"cpolletta@ycombinator.com","gender":"Female","ip_address":"140.134.165.21"},
{"id":12,"first_name":"Olivette","last_name":"Micah","email":"omicahb@cnbc.com","gender":"Polygender","ip_address":"107.8.166.104"},
{"id":13,"first_name":"Malcolm","last_name":"Moules","email":"mmoulesc@homestead.com","gender":"Male","ip_address":"92.62.133.245"},
{"id":14,"first_name":"Omar","last_name":"Matusson","email":"omatussond@redcross.org","gender":"Male","ip_address":"90.107.77.253"},
{"id":15,"first_name":"Yovonnda","last_name":"Cearley","email":"ycearleye@plala.or.jp","gender":"Genderfluid","ip_address":"253.119.203.176"},
{"id":16,"first_name":"Nadia","last_name":"Cornejo","email":"ncornejof@chron.com","gender":"Female","ip_address":"84.105.55.119"},
{"id":17,"first_name":"Crissy","last_name":"Clemenzo","email":"cclemenzog@foxnews.com","gender":"Female","ip_address":"199.3.43.29"},
{"id":18,"first_name":"Charlie","last_name":"Dufour","email":"cdufourh@census.gov","gender":"Male","ip_address":"90.80.232.241"},
{"id":19,"first_name":"Dalton","last_name":"Fitt","email":"dfitti@t-online.de","gender":"Male","ip_address":"28.178.176.248"},
{"id":20,"first_name":"Wynn","last_name":"Garstan","email":"wgarstanj@abc.net.au","gender":"Female","ip_address":"19.62.219.250"},
{"id":21,"first_name":"Boigie","last_name":"Briamo","email":"bbriamok@archive.org","gender":"Male","ip_address":"69.72.187.94"},
{"id":22,"first_name":"Arden","last_name":"Forrington","email":"aforringtonl@jugem.jp","gender":"Genderfluid","ip_address":"171.85.247.170"},
{"id":23,"first_name":"Jeremiah","last_name":"Southouse","email":"jsouthousem@biblegateway.com","gender":"Male","ip_address":"158.76.57.165"},
{"id":24,"first_name":"Francklyn","last_name":"Saward","email":"fsawardn@seesaa.net","gender":"Male","ip_address":"241.44.31.116"},
{"id":25,"first_name":"Darcy","last_name":"Dericot","email":"ddericoto@a8.net","gender":"Male","ip_address":"98.34.238.121"},
{"id":26,"first_name":"Phyllida","last_name":"Birkenhead","email":"pbirkenheadp@newyorker.com","gender":"Female","ip_address":"244.157.83.193"},
{"id":27,"first_name":"Gordon","last_name":"Conyer","email":"gconyerq@arizona.edu","gender":"Male","ip_address":"156.136.177.250"},
{"id":28,"first_name":"Luis","last_name":"Panting","email":"lpantingr@ibm.com","gender":"Male","ip_address":"170.176.202.181"},
{"id":29,"first_name":"Idette","last_name":"Roles","email":"iroless@deliciousdays.com","gender":"Female","ip_address":"221.113.57.250"},
{"id":30,"first_name":"Alfons","last_name":"Abramski","email":"aabramskit@disqus.com","gender":"Male","ip_address":"70.173.8.170"},
{"id":31,"first_name":"Carmine","last_name":"Drinkel","email":"cdrinkelu@printfriendly.com","gender":"Female","ip_address":"90.117.156.179"},
{"id":32,"first_name":"Jannel","last_name":"Agget","email":"jaggetv@dropbox.com","gender":"Female","ip_address":"227.8.123.250"},
{"id":33,"first_name":"Yoshiko","last_name":"Trow","email":"ytroww@e-recht24.de","gender":"Female","ip_address":"165.182.141.28"},
{"id":34,"first_name":"Karl","last_name":"Trewhella","email":"ktrewhellax@google.de","gender":"Genderqueer","ip_address":"79.168.89.46"},
{"id":35,"first_name":"Nana","last_name":"Camolli","email":"ncamolliy@hibu.com","gender":"Genderfluid","ip_address":"243.94.86.164"},
{"id":36,"first_name":"Dallas","last_name":"Burroughes","email":"dburroughesz@about.me","gender":"Female","ip_address":"177.60.204.134"},
{"id":37,"first_name":"Else","last_name":"Meade","email":"emeade10@google.es","gender":"Female","ip_address":"172.81.41.231"},
{"id":38,"first_name":"Estelle","last_name":"Blasli","email":"eblasli11@mozilla.com","gender":"Polygender","ip_address":"120.64.172.69"},
{"id":39,"first_name":"Shaylynn","last_name":"Sisley","email":"ssisley12@sohu.com","gender":"Female","ip_address":"94.226.106.66"},
{"id":40,"first_name":"Ab","last_name":"Bibby","email":"abibby13@yellowpages.com","gender":"Male","ip_address":"137.31.154.46"},
{"id":41,"first_name":"Georgi","last_name":"Goodrick","email":"ggoodrick14@ow.ly","gender":"Male","ip_address":"106.36.170.122"},
{"id":42,"first_name":"Donavon","last_name":"Bairstow","email":"dbairstow15@seesaa.net","gender":"Male","ip_address":"153.176.88.150"},
{"id":43,"first_name":"Roma","last_name":"McComas","email":"rmccomas16@weibo.com","gender":"Male","ip_address":"99.38.209.153"},
{"id":44,"first_name":"Martina","last_name":"Pickance","email":"mpickance17@ted.com","gender":"Female","ip_address":"194.181.11.251"},
{"id":45,"first_name":"Christie","last_name":"Rennocks","email":"crennocks18@spotify.com","gender":"Male","ip_address":"178.75.140.144"},
{"id":46,"first_name":"Mollee","last_name":"Grief","email":"mgrief19@webnode.com","gender":"Female","ip_address":"10.187.60.18"},
{"id":47,"first_name":"Ian","last_name":"Lerwell","email":"ilerwell1a@marketwatch.com","gender":"Male","ip_address":"36.2.54.72"},
{"id":48,"first_name":"Stephi","last_name":"Munslow","email":"smunslow1b@tinyurl.com","gender":"Genderqueer","ip_address":"29.45.135.80"},
{"id":49,"first_name":"Dore","last_name":"Ivanuschka","email":"divanuschka1c@infoseek.co.jp","gender":"Male","ip_address":"40.61.25.220"},
{"id":50,"first_name":"Robin","last_name":"Johns","email":"rjohns1d@lulu.com","gender":"Female","ip_address":"178.38.33.170"}]


let idIngresado = prompt('Ingrese el id del usuario: ')


const buscadorId = usuarios.find((user) => {
        return user.id == idIngresado
});

if(buscadorId){
    console.log(buscadorId);
} else {
    alert('Usuario no encontrado.')
}

const conteoGeneros = usuarios.reduce((acc, user) =>{
    const genero = user.gender;
    
    if (acc[genero]){
        acc[genero]++
    }else{
        acc[genero] = 1;
    }
    return acc;
}, {});

console.log('Conteo de géneros: ', conteoGeneros);
