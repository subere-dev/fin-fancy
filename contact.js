      const button  = document.querySelector('.btn-primary');
        const nameBox = document.querySelector('#name');
        const emailBox = document.querySelector('#email');
        const messageBox = document.querySelector('#message');
        const thanks  = document.querySelector('#form-success');

        button.addEventListener('mouseover', function () {
            button.style.background = '#8debff';
        });

        button.addEventListener('mouseout', function () {
            button.style.background = '';
        });

        button.addEventListener('click', function (event) {
            event.preventDefault();

            const name = nameBox.value.trim();
            const email = emailBox.value.trim();
            const message = messageBox.value.trim();

            if (name === '' || email === '' || message === '') {
                alert('Please fill in your name, email and message.');
                return;
            }

            thanks.textContent = 'Thank you, ' + name + '! Your message is on its way. 🐠';
            thanks.classList.add('show');
            alert('Message sent!');

            document.querySelector('#contact-form').reset();
        });