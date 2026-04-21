import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// CiviSphere AI Brand Colors
const brand = {
  primary: [15, 235, 175], // #0febb0
  dark: [20, 20, 20],
  text: [220, 220, 220],
  textDim: [150, 150, 150]
};

export const generateReceiptPDF = (receipt) => {
  const doc = new jsPDF('p', 'pt', 'a4');

  // Background
  doc.setFillColor(...brand.dark);
  doc.rect(0, 0, 595.28, 841.89, 'F');

  // Header
  doc.setFontSize(28);
  doc.setTextColor(...brand.primary);
  doc.text('CiviSphere AI', 40, 60);

  doc.setFontSize(14);
  doc.setTextColor(...brand.text);
  doc.text('Official Digital Receipt', 40, 85);

  doc.setLineWidth(1);
  doc.setDrawColor(...brand.primary);
  doc.line(40, 100, 550, 100);

  // Receipt Meta
  doc.setFontSize(10);
  doc.setTextColor(...brand.textDim);
  doc.text(`Receipt ID: ${receipt.id || receipt.receiptId || 'N/A'}`, 40, 130);
  doc.text(`Date: ${new Date(receipt.timestamp || receipt.createdAt || Date.now()).toLocaleString()}`, 40, 145);
  doc.text(`Type: ${receipt.type || receipt.actionType || 'General'}`, 40, 160);

  // Table Setup
  const tableData = [
    ['Activity / Item', receipt.item || receipt.resourceName || 'Assistance Provided'],
    ['User / Donor', receipt.donor || receipt.user?.name || 'Anonymous'],
    ['Trust Points Earned', `+${receipt.trustPoints || receipt.trustPointsAdded || 0} TP`]
  ];

  if (receipt.carbonSaved) {
    tableData.push(['Carbon Saved', `${receipt.carbonSaved} kg CO2`]);
  }
  if (receipt.sdg) {
    tableData.push(['SDG Contribution', receipt.sdg]);
  }
  if (receipt.locality) {
    tableData.push(['Location', receipt.locality]);
  }

  autoTable(doc, {
    startY: 190,
    head: [['Detail Reference', 'Data Info']],
    body: tableData,
    theme: 'grid',
    headStyles: {
      fillColor: brand.primary,
      textColor: [0, 0, 0],
      fontStyle: 'bold'
    },
    styles: {
      fillColor: [30, 30, 30],
      textColor: brand.text,
      lineColor: [50, 50, 50],
      lineWidth: 0.5
    },
    alternateRowStyles: {
      fillColor: [35, 35, 35]
    }
  });

  // Footer & Seal
  const finalY = doc.lastAutoTable.finalY || 350;

  doc.setFontSize(12);
  doc.setTextColor(...brand.text);
  doc.text('Thank you for making a difference!', 40, finalY + 40);

  doc.setFontSize(9);
  doc.setTextColor(...brand.textDim);
  doc.text('Generated securely via CiviSphere AI Immutable Ledger.', 40, finalY + 60);
  doc.text('This document verifies genuine community participation.', 40, finalY + 75);

  // Download Action
  const filename = `CiviSphere_Receipt_${receipt.id || Date.now()}.pdf`;
  doc.save(filename);
};
