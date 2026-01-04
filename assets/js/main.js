
// MarkView - Main Logic
document.addEventListener('DOMContentLoaded', function () {
    const input = document.getElementById('markdown-input');
    const preview = document.getElementById('markdown-preview');
    const themeToggle = document.getElementById('theme-toggle');
    const copyBtn = document.getElementById('copy-btn');
    const downloadBtn = document.getElementById('download-btn');
    const wordCount = document.getElementById('word-count');
    const charCount = document.getElementById('char-count');
    const htmlTag = document.documentElement;

    // Configure marked.js with highlight.js
    marked.setOptions({
        highlight: function (code, lang) {
            const language = hljs.getLanguage(lang) ? lang : 'plaintext';
            return hljs.highlight(code, { language }).value;
        },
        langPrefix: 'hljs language-',
        breaks: true,
        gfm: true
    });

    // Default sample markdown
    const defaultMarkdown = `# Welcome to MarkView 🚀

MarkView is a **premium**, real-time Markdown previewer designed for developers and writers.

## Features
- [x] Live Preview
- [x] Syntax Highlighting
- [x] Dark/Light Mode
- [x] Word & Character Count
- [x] Copy to Clipboard
- [x] Glassmorphic UI

### Code Example
\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}! Welcome to MarkView.\`);
}

greet('User');
\`\`\`

> "Markdown is a lightweight markup language that you can use to add formatting elements to plaintext text documents."

### Tables
| Feature | Supported |
| :--- | :--- |
| Tables | Yes ✅ |
| Lists | Yes ✅ |
| Images | Yes ✅ |

Start writing and see the magic!`;

    input.value = defaultMarkdown;
    updatePreview(defaultMarkdown);

    // Event Listeners
    input.addEventListener('input', function () {
        updatePreview(this.value);
    });

    // Theme Toggle
    themeToggle.addEventListener('click', function () {
        const currentTheme = htmlTag.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlTag.setAttribute('data-theme', newTheme);

        // Update icon
        const icon = themeToggle.querySelector('i');
        icon.className = newTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';

        // Save preference
        localStorage.setItem('markview-theme', newTheme);
    });

    // Load saved theme
    const savedTheme = localStorage.getItem('markview-theme');
    if (savedTheme) {
        htmlTag.setAttribute('data-theme', savedTheme);
        const icon = themeToggle.querySelector('i');
        icon.className = savedTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    // Copy to Clipboard
    copyBtn.addEventListener('click', function () {
        input.select();
        document.execCommand('copy');

        // Visual feedback
        const icon = copyBtn.querySelector('i');
        icon.className = 'fas fa-check text-success';
        setTimeout(() => {
            icon.className = 'fas fa-copy';
        }, 2000);
    });

    // Download as HTML
    downloadBtn.addEventListener('click', function () {
        const content = preview.innerHTML;
        const blob = new Blob([content], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'markview-export.html';
        a.click();
        URL.revokeObjectURL(url);
    });

    function updatePreview(text) {
        preview.innerHTML = marked.parse(text);
        updateStats(text);

        // Trigger highlight.js for any new code blocks
        preview.querySelectorAll('pre code').forEach((block) => {
            hljs.highlightElement(block);
        });
    }

    function updateStats(text) {
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const chars = text.length;

        wordCount.textContent = `\${words} words`;
        charCount.textContent = `\${chars} chars`;
    }
});
