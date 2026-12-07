document.addEventListener('DOMContentLoaded', () => {
    const screen = document.getElementById('screen');
    const button = document.querySelectorAll('button');
    const clearBtn = document.getElementById('clear');

    let currentInput = '';

    button.forEach(button => {
        button.addEventListener('click', (e) =>{
            const value = e.target.innerText;

            if(e.target === clearBtn || value.toLowerCase() === 'clear') {
                currentInput = '';
                screen.innerText = currentInput;
            }
            else if (value === '=') {
                try {
                    currentInput = eval(currentInput).toString();
                    screen.innerText = currentInput;   
                } catch (error) {
                    screen.innerText = 'Error';
                    currentInput = '';
                }
            }

            else if (value !== 'History') {
                currentInput += value;
                screen.innerText = currentInput;
            }

        });
    });
});