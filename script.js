class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        if (this.currentOperand === '0') return;
        
        if (this.currentOperand.length === 1) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
        
        if (this.currentOperand.length > 15) {
            this.currentOperand = this.currentOperand.slice(0, 15);
        }
        
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    alert('Ошибка: деление на ноль!');
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        this.currentOperand = Math.round(computation * 10000000000) / 10000000000;
        this.currentOperand = this.currentOperand.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    updateDisplay() {
        this.currentOperandElement.textContent = this.currentOperand;
        
        if (this.operation != null) {
            let operationSymbol = '';
            switch (this.operation) {
                case '+': operationSymbol = '+'; break;
                case '-': operationSymbol = '-'; break;
                case '*': operationSymbol = '×'; break;
                case '/': operationSymbol = '÷'; break;
            }
            this.previousOperandElement.textContent = `${this.previousOperand} ${operationSymbol}`;
        } else {
            this.previousOperandElement.textContent = '';
        }
    }

    animateButton(button) {
        button.classList.add('btn-press');
        setTimeout(() => {
            button.classList.remove('btn-press');
        }, 100);
    }
}

const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');
const calculator = new Calculator(previousOperandElement, currentOperandElement);

document.addEventListener('DOMContentLoaded', () => {
    // Цифры
    document.querySelectorAll('[data-number]').forEach(button => {
        button.addEventListener('click', () => {
            calculator.animateButton(button);
            const number = button.getAttribute('data-number');
            calculator.appendNumber(number);
        });
    });
    
    // Операторы
    document.querySelectorAll('[data-operator]').forEach(button => {
        button.addEventListener('click', () => {
            calculator.animateButton(button);
            const operator = button.getAttribute('data-operator');
            calculator.chooseOperation(operator);
        });
    });
    
    // Очистка AC
    document.querySelector('[data-action="clear"]').addEventListener('click', () => {
        const button = document.querySelector('[data-action="clear"]');
        calculator.animateButton(button);
        calculator.clear();
    });
    
    // Удаление ⌫
    document.querySelector('[data-action="delete"]').addEventListener('click', () => {
        const button = document.querySelector('[data-action="delete"]');
        calculator.animateButton(button);
        calculator.delete();
    });
    
    // Равно
    document.querySelector('[data-action="equals"]').addEventListener('click', () => {
        const button = document.querySelector('[data-action="equals"]');
        calculator.animateButton(button);
        calculator.compute();
    });
    
    // Поддержка клавиатуры
    document.addEventListener('keydown', (event) => {
        const key = event.key;
        
        if (/[0-9.]/.test(key)) {
            event.preventDefault();
            calculator.appendNumber(key);
            const button = document.querySelector(`[data-number="${key}"]`);
            if (button) calculator.animateButton(button);
        }
        
        if (key === '+') {
            event.preventDefault();
            calculator.chooseOperation('+');
            const button = document.querySelector('[data-operator="+"]');
            if (button) calculator.animateButton(button);
        }
        if (key === '-') {
            event.preventDefault();
            calculator.chooseOperation('-');
            const button = document.querySelector('[data-operator="-"]');
            if (button) calculator.animateButton(button);
        }
        if (key === '*') {
            event.preventDefault();
            calculator.chooseOperation('*');
            const button = document.querySelector('[data-operator="*"]');
            if (button) calculator.animateButton(button);
        }
        if (key === '/') {
            event.preventDefault();
            calculator.chooseOperation('/');
            const button = document.querySelector('[data-operator="/"]');
            if (button) calculator.animateButton(button);
        }
        
        if (key === 'Enter' || key === '=') {
            event.preventDefault();
            calculator.compute();
            const button = document.querySelector('[data-action="equals"]');
            if (button) calculator.animateButton(button);
        }
        
        if (key === 'Backspace') {
            event.preventDefault();
            calculator.delete();
            const button = document.querySelector('[data-action="delete"]');
            if (button) calculator.animateButton(button);
        }
        
        if (key === 'Escape') {
            event.preventDefault();
            calculator.clear();
            const button = document.querySelector('[data-action="clear"]');
            if (button) calculator.animateButton(button);
        }
    });
});