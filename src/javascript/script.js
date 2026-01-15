const form = document.getElementById('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = [
        {
            id: 'name',
            label: 'Nome',
            validator: nameIsValid
        },
        {
            id: 'email',
            label: 'E-mail',
            validator: emailIsValid
        },
        {
            id: 'password',
            label: 'Senha',
            validator: passwordIsSecure
        },
        {
            id: 'confirm-password',
            label: 'Confirmar senha',
            validator: passwordsMatch
        }
    ];

     const errorIcon = '<i class="fa-solid fa-circle-exclamation"></i>';

     fields.forEach(function (field){
         const input = document.getElementById(field.id);
         const inputBox = input.closest('.input-box');
         const inputValue = input.value;

         const errorSpan = inputBox.querySelector('.error');
         errorSpan.innerHTML = '';

         inputBox.classList.remove('invalid');
         inputBox.classList.add('valid');

         const fieldValidator = field.validator(inputValue);
         if (!fieldValidator.isValid) {
             errorSpan.innerHTML = `${errorIcon} ${fieldValidator.errorMessage}`;
             inputBox.classList.add('invalid');
             inputBox.classList.remove('valid');
             return;
         }


     });
     
    
});

function isEmpty(value) {
    return value === '';
}

function nameIsValid(value){
    const validator = {
        isValid: true,
        errorMessage: null
    }
    
    

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O campo é obrigatório.';
        return validator;
    }

    const min = 3;

    if (value.length < min) {
        validator.isValid = false;
        validator.errorMessage = `O nome deve ter no mínimo ${min} caracteres.`;
        return validator;
    }

    const regex = /^[a-zA-Z]/;
    if (!regex.test(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O nome deve conter apenas letras.';
        return validator;
    }


    return validator;
}

function emailIsValid(value){
    const validator = {
        isValid: true,
        errorMessage: null
    }

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O e-mail é obrigatório.';
        return validator;
    }

    const regex = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");

    if (!regex.test(value)) {
        validator.isValid = false;
        validator.errorMessage = 'Insira um e-mail válido.';
        return validator;
    }

    return validator;
}

function passwordIsSecure(value){
    const validator = {
        isValid: true,
        errorMessage: null
    }

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.errorMessage = 'A senha é obrigatória.';
        return validator;
    }

    const regex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");

    if (!regex.test(value)) {
        validator.isValid = false;
        validator.errorMessage = `Sua senha deve conter ao menos: <br/>
        8 caracteres <br/>
        1 letra maiúscula <br/>
        1 letra minúscula <br/>
        1 número <br/>
        1 caractere especial.`;
        return validator;
    }

    return validator;
}

function passwordsMatch(value){
    const validator = {
        isValid: true,
        errorMessage: null
    }


    const passwordValue = document.getElementById('password').value;

    if (value === '' || passwordValue !== value) {
        validator.isValid = false;
        validator.errorMessage = 'As senhas devem ser iguais.';
        return validator;
    }

    return validator;
}

const passwordIcons = document.querySelectorAll('.password-icon');

passwordIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        const input = icon.previousElementSibling;
        const isPassward = input.type === 'password';

        input.type = isPassward ? 'text' : 'password';
        icon.classList.toggle('fa-eye', isPassward);
        icon.classList.toggle('fa-eye-slash', !isPassward);
    });
});