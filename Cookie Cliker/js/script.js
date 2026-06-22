const btn = document.querySelector('#click');
const btn_multi = document.querySelector('#multiplier');
const btn_autoclic = document.querySelector('#autoclic');

let compteur = 0;
let qte_par_click = 1;
let cout_multiplicateur = 10;
let autoclicker_achete = false; // Sécurité pour ne pas l'acheter plusieurs fois

function repaint() {
    document.querySelector('#affichage').innerHTML = compteur;
    document.querySelector('#multi_cost').innerHTML = cout_multiplicateur;
    
    // Étape 14 : Gestion du bouton Multiplicateur
    if (compteur >= cout_multiplicateur) {
        btn_multi.classList.remove('desactive');
    } else {
        btn_multi.classList.add('desactive');
    }

    // Étape 14 : Gestion du bouton Autoclicker
    if (!autoclicker_achete) {
        if (compteur >= 200) {
            btn_autoclic.classList.remove('desactive');
        } else {
            btn_autoclic.classList.add('desactive');
        }
    }
}

function create_dropping_chorizo() {
    let node = document.querySelector('.chorizo');
    let div = document.createElement('div');
    div.style.position = 'relative';
    div.style.width = '50px';
    div.style.margin = '0 auto';

    let image = document.createElement('img');
    image.src = "Images/chorizo.png";
    image.classList.add('drop');

    div.appendChild(image);
    node.appendChild(div);

    setTimeout(() => { div.remove() }, 1000); // Supprime après 1s (fin de l'animation CSS)
}

function click_on_button(event) {
    compteur += qte_par_click;
    create_dropping_chorizo();
    repaint();
}

// Le clic sur le gros chorizo central déclenche le score
btn.addEventListener('click', click_on_button);

function appliquer_multiplicateur(event) {
    if (compteur >= cout_multiplicateur) {
        console.log("Achat d'un multiplicateur");
        compteur -= cout_multiplicateur;
        
        // Étape 5 et 8 : On applique le multiplicateur
        qte_par_click = qte_par_click * 2;
        cout_multiplicateur = cout_multiplicateur * 2;
        
        repaint();
    } else {
        console.error("Vous n'avez pas assez de sous");
    }
}

function autoclicker(event) {
    // Étape 11 & 12 : On vérifie le score ET si on ne l'a pas déjà activé
    if (compteur >= 200 && !autoclicker_achete) {
        autoclicker_achete = true;
        compteur -= 200; // Optionnel : Déduit le coût du score
        
        btn_autoclic.innerHTML = "Autoclic Activé";
        btn_autoclic.style.opacity = "0.5"; // Donne un effet désactivé visuel
        
        // Lance le clic automatique toutes les secondes
        setInterval(() => {
            click_on_button();
        }, 1000);
        
        repaint();
    } else if (autoclicker_achete) {
        console.log("Autoclicker déjà en cours d'utilisation.");
    } else {
        console.error("Pas assez de sous pour l'autoclic (Requis: 200)");
    }
}

btn_multi.addEventListener('click', appliquer_multiplicateur);
btn_autoclic.addEventListener('click', autoclicker);

// Force la vérification des boutons dès le lancement du jeu
repaint();