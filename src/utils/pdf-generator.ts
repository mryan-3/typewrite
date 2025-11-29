import { jsPDF } from 'jspdf';

export const generatePDF = (text: string, title: string = 'ANTIGRAVITY') => {
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4'
    });

    // Set background color (simulating old paper)
    // jsPDF doesn't support setting background color directly easily for the whole page without a rect
    doc.setFillColor(244, 241, 234); // #f4f1ea
    doc.rect(0, 0, doc.internal.pageSize.width, doc.internal.pageSize.height, 'F');

    // Draw grid lines (simulating texture)
    doc.setDrawColor(0, 0, 0); // Black
    doc.setLineWidth(0.5); // Thin lines

    const width = doc.internal.pageSize.width;
    const height = doc.internal.pageSize.height;
    const gridSize = 20; // Match CSS background-size

    // We use a very high transparency for the grid to make it subtle
    // jsPDF doesn't handle alpha in setDrawColor easily in all versions,
    // but we can try setting a light gray color instead.
    doc.setDrawColor(230, 230, 230); // Very light gray

    // Vertical lines
    for (let x = 0; x < width; x += gridSize) {
        doc.line(x, 0, x, height);
    }

    // Horizontal lines
    for (let y = 0; y < height; y += gridSize) {
        doc.line(0, y, width, y);
    }

    // Set font
    doc.setFont('Courier');

    // Add Title
    doc.setFontSize(24);
    doc.setTextColor(43, 43, 43); // #2b2b2b
    doc.text(title.toUpperCase(), width / 2, 60, { align: 'center' });

    // Add text
    doc.setFontSize(12);
    const margin = 50;
    const maxWidth = doc.internal.pageSize.width - (margin * 2);
    const lines = doc.splitTextToSize(text, maxWidth);

    doc.text(lines, margin, 100);

    // Sanitize filename
    const filename = title.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'letter';
    doc.save(`${filename}.pdf`);
};
