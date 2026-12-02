from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib import colors

root = Path(__file__).parent
out = Path(r"C:\Users\IyyappanBalasundaram\OneDrive - University of the People\Documents\ChatGPT\Web programing 1\CS2205_Unit_3_Submission_Report.pdf")
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="BodyCustom", parent=styles["BodyText"], fontName="Times-Roman", fontSize=11, leading=17, spaceAfter=10))
styles["Title"].fontName = "Times-Bold"
styles["Heading1"].fontName = "Times-Bold"
story = [Spacer(1, 1.2*inch), Paragraph("CS 2205 Web Programming 1", styles["Title"]), Spacer(1, 18), Paragraph("Unit 3 Assignment: SouthConnect Contact Form", styles["Title"]), Spacer(1, 30), Paragraph("Iyyappan Balasundaram", styles["BodyCustom"]), Paragraph("University of the People", styles["BodyCustom"]), Paragraph("December 2, 2026", styles["BodyCustom"]), PageBreak()]
story += [Paragraph("Project Overview", styles["Heading1"]), Paragraph("SouthConnect is a fictional customer contact experience demonstrating semantic HTML form construction, CSS presentation, client-side validation, GET query-string preview, and server-side POST handling. The visual identity uses midnight ink, warm ivory, restrained teal, and copper accents.", styles["BodyCustom"]), Paragraph("Implementation", styles["Heading1"]), Paragraph("The HTML uses a main landmark, explicit labels, a fieldset for contact method, required controls, a phone pattern, and a select element. CSS provides a two-column desktop composition, a stacked mobile layout, visible focus states, responsive controls, and validation-ready visual states. JavaScript validates values, renders the GET preview as a summary card, and submits valid data to the local POST endpoint.", styles["BodyCustom"]), Paragraph("Testing and Evidence", styles["Heading1"])]
data = [["Test", "Observed result"], ["GET page and assets", "HTTP 200 for HTML, CSS and JavaScript"], ["GET preview", "Chrome displayed the structured six-field summary"], ["POST submission", "HTTP 200 JSON success response"], ["Validation", "Incomplete data is blocked and the first invalid field receives focus"], ["Responsive CSS", "Desktop two-column layout and stacked breakpoints are implemented"]]
table = Table(data, colWidths=[1.65*inch, 4.8*inch], repeatRows=1)
table.setStyle(TableStyle([("BACKGROUND", (0,0), (-1,0), colors.HexColor("#17252b")), ("TEXTCOLOR", (0,0), (-1,0), colors.white), ("FONTNAME", (0,0), (-1,0), "Times-Bold"), ("FONTNAME", (0,1), (-1,-1), "Times-Roman"), ("FONTSIZE", (0,0), (-1,-1), 9), ("GRID", (0,0), (-1,-1), .5, colors.HexColor("#b9c6c2")), ("VALIGN", (0,0), (-1,-1), "TOP"), ("PADDING", (0,0), (-1,-1), 7)]))
story += [table, Spacer(1, 16), Paragraph("The sample identity and contact values are fictional. The local server confirms receipt and intentionally stores no personal data.", styles["BodyCustom"]), PageBreak(), Paragraph("Source Files and References", styles["Heading1"]), Paragraph("The accompanying ZIP contains index.html, styles.css, script.js, server.js, README.md, and TEST_REPORT.md.", styles["BodyCustom"]), Paragraph("Mozilla Developer Network. (n.d.). HTML forms. https://developer.mozilla.org/en-US/docs/Learn/Forms", styles["BodyCustom"]), Paragraph("World Wide Web Consortium. (n.d.). Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/", styles["BodyCustom"])]
def footer(canvas, doc):
    canvas.saveState(); canvas.setFont("Times-Roman", 9); canvas.drawRightString(A4[0]-inch, .55*inch, f"Page {doc.page}"); canvas.restoreState()
doc = SimpleDocTemplate(str(out), pagesize=A4, rightMargin=inch, leftMargin=inch, topMargin=inch, bottomMargin=inch)
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(out)
