from pdfminer.high_level import extract_text
text = extract_text('e:/3d-portfolio-main/public/Mahendra_Gurjar_Resume.pdf')
print(text.encode('utf-8'))
