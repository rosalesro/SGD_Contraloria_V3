import docx
import sys

try:
    doc = docx.Document(r'../Cambios/guia_antigravity_detalle_documentos_modal.docx')
    for p in doc.paragraphs:
        print(p.text)
except Exception as e:
    print(f"Error: {e}")
