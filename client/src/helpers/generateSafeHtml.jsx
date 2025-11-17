import DOMPurify from 'dompurify';

function SafeHtml({ html, isLimit = false }) {
    if (!html) return null;

    const clean = DOMPurify.sanitize(html);

    if (isLimit) {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = clean;
        const text = tempDiv.textContent || tempDiv.innerText || "";
        const short = text.substring(0, 100) + "...";
        return <span>{short}</span>;
    }

    return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}

export default SafeHtml;
