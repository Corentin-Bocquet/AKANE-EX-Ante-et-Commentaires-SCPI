
import { UserProductSelection, AppState, FeeCategory } from '../types';
import { calculateFees, formatCurrency, formatPercent } from '../utils/calculations';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * INSTRUCTIONS POUR LES IMAGES :
 * Pour que les images s'affichent, vous devez copier le code Base64 des images (format PNG ou JPEG) 
 * dans les constantes ci-dessous.
 */
const HEADER_IMAGE_BASE64 = ""; // Copiez ici le Base64 de l'image logo + immeuble
const FOOTER_IMAGE_BASE64 = ""; // Copiez ici le Base64 de l'image bandeau réglementaire

/**
 * Dessine l'en-tête et le pied de page AKANE sur la page courante.
 */
const drawBranding = (doc: jsPDF) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // --- EN-TÊTE (Header) ---
  if (HEADER_IMAGE_BASE64) {
    try {
      // Positionnement en haut à droite
      // Largeur: 90mm, Hauteur: proportionnelle (ex: 30mm)
      doc.addImage(HEADER_IMAGE_BASE64, 'PNG', pageWidth - 100, 5, 90, 30);
    } catch (e) {
      console.warn("Erreur chargement image en-tête");
    }
  } else {
    // Fallback texte si image manquante
    doc.setFontSize(14);
    doc.setTextColor(8, 64, 64);
    doc.text("AKANE PATRIMOINE", pageWidth - 15, 15, { align: 'right' });
    doc.setFontSize(8);
    doc.text("6 PLACE DE LA MADELEINE", pageWidth - 15, 20, { align: 'right' });
  }

  // --- PIED DE PAGE (Footer) ---
  if (FOOTER_IMAGE_BASE64) {
    try {
      // Largeur totale moins marges
      doc.addImage(FOOTER_IMAGE_BASE64, 'PNG', 10, pageHeight - 35, pageWidth - 20, 25);
    } catch (e) {
      console.warn("Erreur chargement image pied de page");
    }
  } else {
    doc.setDrawColor(8, 64, 64);
    doc.setLineWidth(0.1);
    doc.line(15, pageHeight - 20, pageWidth - 15, pageHeight - 20);
    doc.setFontSize(7);
    doc.setTextColor(100);
    doc.text("AKANE PATRIMOINE - SARL au capital de 1 000 € - 6 Place de la Madeleine 75008 PARIS", pageWidth / 2, pageHeight - 12, { align: 'center' });
  }
};

export const exportToPDF = (appState: AppState) => {
  const doc = new jsPDF();
  const primaryColor = [8, 64, 64]; // #084040

  // On dessine l'identité visuelle sur la première page
  drawBranding(doc);

  doc.setFontSize(22);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text("Rapport d'Investissement", 14, 40); // Abaissé pour laisser place à l'en-tête
  doc.setFontSize(10);
  doc.setTextColor(100);
  

  let yOffset = 60;

  appState.selections.forEach((sel, index) => {
    const productDef = appState.catalogue.find(p => p.id === sel.productId);
    if (!productDef) return;

    // Vérification de l'espace avant de commencer un nouveau produit
    if (yOffset > 220) {
      doc.addPage();
      drawBranding(doc);
      yOffset = 45; // StartY sur nouvelle page après en-tête
    }

    doc.setFontSize(16);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(`${index + 1}. ${productDef.name}`, 14, yOffset);
    yOffset += 10;

    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text(`Montant investi : ${formatCurrency(sel.investedAmount)}`, 14, yOffset);
    yOffset += 10;

    const fees = calculateFees(sel.investedAmount, sel.feeOverrides || productDef.defaultFees);
    
    const tableData = fees.flatMap(cat => {
      const rows: any[][] = cat.lines.map(l => [l.label, formatPercent(l.percentage), formatCurrency(l.amount)]);
      rows.push([{ content: cat.category, styles: { fontStyle: 'bold' } }, formatPercent(cat.totalPercentage), formatCurrency(cat.totalAmount)]);
      return rows;
    });

    autoTable(doc, {
      startY: yOffset,
      head: [['Désignation', '%', 'Montant (€)']],
      body: tableData,
      headStyles: { fillColor: primaryColor as any },
      theme: 'grid',
      // MARGINS : Important pour éviter la superposition avec l'en-tête et le pied de page sur les pages suivantes
      margin: { top: 40, bottom: 40, left: 14, right: 14 },
      didDrawPage: (data) => {
        // Redessiner le branding sur chaque nouvelle page générée par le tableau
        drawBranding(doc);
      },
      didDrawCell: (data) => {
          yOffset = data.cursor?.y || yOffset;
      }
    });

    yOffset += 15;
    
    // Vérification espace pour le commentaire
    if (yOffset > 240) {
        doc.addPage();
        drawBranding(doc);
        yOffset = 45;
    }

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text("Commentaire du conseiller :", 14, yOffset);
    yOffset += 7;
    doc.setFont('helvetica', 'normal');
    const splitComment = doc.splitTextToSize(sel.customComment, 180);
    doc.text(splitComment, 14, yOffset);
    yOffset += (splitComment.length * 7) + 20;
  });

  doc.save(`Rapport_AKANE_${new Date().toISOString().split('T')[0]}.pdf`);
};

export const exportToDocxPlaceholder = async (appState: AppState) => {
  alert("La génération DOCX nécessite le chargement d'un template .docx binaire.\n" + 
        "Les placeholders {{#produits}}...{{/produits}} seront injectés.\n" +
        "Le header et footer du template seront conservés intacts.");
  
  console.log("Data structure for DOCX template:", appState.selections.map(sel => {
    const p = appState.catalogue.find(x => x.id === sel.productId);
    return {
      nom: p?.name,
      montant: formatCurrency(sel.investedAmount),
      commentaire: sel.customComment,
      frais: calculateFees(sel.investedAmount, sel.feeOverrides || p!.defaultFees)
    };
  }));
};
