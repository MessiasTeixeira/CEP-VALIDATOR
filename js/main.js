cepID = document.getElementById('cep');
numberID = document.getElementById('number');
streetID = document.getElementById('street');
cityID = document.getElementById('city');
neighborhoodID = document.getElementById('neighborhood');
stateID = document.getElementById('state');
cepError = document.getElementById('cepError');


cepID.addEventListener('blur', () => {
    ErrorCep()
})

cepID.addEventListener('blur', () => {
    let cep = cepID.value;

    if (/\d{5}-\d{3}/.test(cep)) {
        ValidCep(cep);
    }
})

cepID.addEventListener('focus', () => {
    ErrorHidden()
})

function ValidCep(cep) {
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    fetch(url)
        .then(res => res.json())
        .then(cepInfo => {
            if (cepInfo.erro) {
                streetID.value = ''
                neighborhoodID.value = ''
                cityID.value = ''
                stateID.value = ''
                ErrorCep()
            } else {
                streetID.value = cepInfo.logradouro
                neighborhoodID.value = cepInfo.bairro
                cityID.value = cepInfo.localidade
                stateID.value = cepInfo.uf
                numberID.focus()
                ErrorHidden()
            }
        })
        .catch(() => {
            ErrorCep();
        })
}

function ErrorHidden(){
    cepID.classList.remove('input-cep-error')
    cepError.classList.add('hidden')
}

function ErrorCep(){
    cepID.classList.add('input-cep-error')
    cepError.classList.remove('hidden')
}
