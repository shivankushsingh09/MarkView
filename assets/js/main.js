
// Live Markdown Previewer using marked.js
document.addEventListener('DOMContentLoaded', function () {
	const input = document.getElementById('markdown-input');
	const preview = document.getElementById('markdown-preview');

	// Default sample markdown
	const defaultMarkdown = `# Welcome to MarkView\n\nType your **Markdown** on the left!\n\n- Live preview\n- Syntax highlighting\n- Responsive design\n\n> Start writing and see the magic!`;
	input.value = defaultMarkdown;
	preview.innerHTML = marked.parse(defaultMarkdown);

	input.addEventListener('input', function () {
		const markdownText = input.value;
		preview.innerHTML = marked.parse(markdownText);
	});
});
