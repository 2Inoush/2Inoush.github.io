const btn = document.querySelector('#click');
const btn_multi = document.querySelector('#multiplier');
const btn_autoclic = document.querySelector('#autoclic');

let compteur = 0;
let qte_par_click = 1
let cout_multiplicateur = 10

function repaint() {
        document.querySelector('#affichage').innerHTML = compteur
        document.querySelector('#multi_cost').innerHTML = cout_multiplicateur
        document.querySelector('#click_value').innerHTML = qte_par_click
}
function create_dropping_chorizo() {
    /*
    Creating this html block and adding it to the .chorizo node.
    
    <div style="position: relative">
        <img src="Images/chorizo.png" class="drop">
    </div>
     */
    let node = document.querySelector('.chorizo');
    let div = document.createElement('div')
    div.style.position = 'relative';
    div.style.width = '50px';
    div.style.margin = '0 auto';

    let image = document.createElement('img');
    image.src = "Images/chorizo.png";
    image.classList.add('drop');

    div.appendChild(image);
    node.appendChild(div);

    setTimeout(() => {div.remove()}, 1000) // delete node after 1s as specified in the animation of .drop CSS class
}
function click_on_button(event) {
    compteur += qte_par_click
    create_dropping_chorizo();
    repaint()
}

btn.addEventListener('click', click_on_button)


function appliquer_multiplicateur(event) {
    if(compteur >= cout_multiplicateur) {
        console.log("Achat d'un multiplicateur")
        compteur -= cout_multiplicateur
        qte_par_click = qte_par_click * 2
        cout_multiplicateur = cout_multiplicateur * 2
       repaint()
    } else {
        console.error("Vous n'avez Pas assez de sous")
    }
    
}

function autoclicker(event){
        if(compteur >= 200){
            let timerId = setInterval(() => click_on_button(), 1000);
        }
}

btn_multi.addEventListener('click', appliquer_multiplicateur)

btn_autoclic.addEventListener('click', autoclicker)
