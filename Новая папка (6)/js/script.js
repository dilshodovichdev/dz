const buttons = document.querySelectorAll('.tabheader__item');
const tabContents = document.querySelectorAll('.tabcontent');
const slides = document.querySelectorAll('.offer__slide');
const prev = document.querySelector('.offer__slider-prev');
const next = document.querySelector('.offer__slider-next');
const current = document.querySelector('#current');
const total = document.querySelector('#total');
const freeDayForm = document.querySelector('.order__form'); 
const callbackForm = document.querySelector('.modal__form'); 

const modal = document.querySelector('.modal');
const openModalButtons = document.querySelectorAll('[data-modal]');
const closeModalButton = document.querySelector('[data-close]');

let slideIndex = 1;
let freeDayData = {};
let callbackData = {};

function hideTabs() {
    tabContents.forEach(item => {
        item.classList.remove('show');
        item.classList.add('hide');
    });

    buttons.forEach(item => {
        item.classList.remove('tabheader__item_active');
    });
}

function showTabs(i = 0) {
    tabContents[i].classList.remove('hide');
    tabContents[i].classList.add('show');
    buttons[i].classList.add('tabheader__item_active');
}

hideTabs();
showTabs(0);

buttons.forEach((button, index) => {
    button.onclick = () => {
        hideTabs();
        showTabs(index);
    };
});

function showSlides(n) {
    if (n > slides.length) {
        slideIndex = 1;
    }

    if (n < 1) {
        slideIndex = slides.length;
    }

    slides.forEach(item => {
        item.style.display = 'none';
    });

    slides[slideIndex - 1].style.display = 'block';

    if (slideIndex < 10) {
        current.textContent = `0${slideIndex}`;
    } else {
        current.textContent = slideIndex;
    }
}

if (slides.length < 10) {
    total.textContent = `0${slides.length}`;
} else {
    total.textContent = slides.length;
}

showSlides(slideIndex);

prev.onclick = () => {
    slideIndex--;
    showSlides(slideIndex);
};

next.onclick = () => {
    slideIndex++;
    showSlides(slideIndex);
};

if (freeDayForm) {
    freeDayForm.onsubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(freeDayForm);
        freeDayData = Object.fromEntries(formData.entries());
        console.log(freeDayData);
    };
}

if (callbackForm) {
    callbackForm.onsubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(callbackForm);
        callbackData = Object.fromEntries(formData.entries());
        console.log(callbackData);
        
        modal.classList.add('hide');
        modal.classList.remove('show');
    };

    const callbackBtn = callbackForm.querySelector('button');
    if (callbackBtn) {
        callbackBtn.onclick = (e) => {
            e.preventDefault();
            const formData = new FormData(callbackForm);
            callbackData = Object.fromEntries(formData.entries());
            console.log(callbackData);

            modal.classList.add('hide');
            modal.classList.remove('show');
        };
    }
}

openModalButtons.forEach(btn => {
    btn.onclick = () => {
        modal.classList.add('show');
        modal.classList.remove('hide');
    };
});

if (closeModalButton) {
    closeModalButton.onclick = () => {
        modal.classList.add('hide');
        modal.classList.remove('show');
    };
}

if (modal) {
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.classList.add('hide');
            modal.classList.remove('show');
        }
    };
}