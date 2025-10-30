// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

// Set initial theme
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Run Code Button
const runCodeBtn = document.getElementById('run-code');
const pythonCode = document.getElementById('python-code');
const codeOutput = document.getElementById('code-output');

runCodeBtn.addEventListener('click', () => {
    // In a real implementation, you would send this to a Python interpreter
    // For demo purposes, we'll just show the code
    codeOutput.innerHTML = `<div class="output-line">>>> Running your code...</div>`;
    
    try {
        // This is just a simulation - in reality you'd need a Python interpreter
        const code = pythonCode.value;
        const mockOutput = simulatePythonExecution(code);
        
        codeOutput.innerHTML = mockOutput.map(line => 
            `<div class="output-line">${line}</div>`
        ).join('');
    } catch (error) {
        codeOutput.innerHTML = `<div class="output-error">Error: ${error.message}</div>`;
    }
});

function simulatePythonExecution(code) {
    // This is a mock function that simulates Python output
    const lines = code.split('\n');
    const output = [];
    
    // Simple simulation for demo purposes
    if (code.includes('print("Hello, Python!")')) {
        output.push('Hello, Python!');
    }
    
    if (code.includes('def add(a, b)')) {
        output.push('8'); // Result of add(3, 5)
    }
    
    if (code.includes('for i in range(5)')) {
        output.push('0', '1', '2', '3', '4');
    }
    
    if (output.length === 0) {
        output.push('Code executed successfully (simulated output)');
    }
    
    return output;
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Button animations
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mousedown', () => {
        button.style.transform = 'translateY(1px)';
    });
    
    button.addEventListener('mouseup', () => {
        button.style.transform = '';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = '';
    });
});

// Card hover effects
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const codeBlock = card.querySelector('pre');
        if (codeBlock) {
            codeBlock.style.boxShadow = 'inset 0 0 10px rgba(55, 118, 171, 0.3)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const codeBlock = card.querySelector('pre');
        if (codeBlock) {
            codeBlock.style.boxShadow = '';
        }
    });
});

