const ERROR_EXPLANATIONS: Record<string, string> = {
  '#NAME?':
    'Tanınmayan fonksiyon adı veya tırnaksız metin kullanıldı. LibreOffice Calc fonksiyon adlarını İngilizce (SUM, IF, VLOOKUP vb.) yazmalı ve metinleri çift tırnak ("") içine almalısın.',
  '#VALUE!':
    'Formülde yanlış veri tipi kullanıldı (örneğin bir sayıyı metinle çarpmaya veya toplamaya çalışmak).',
  '#REF!':
    'Geçersiz bir hücre başvurusu var. Başvurulan hücre adresi tablo sınırlarının dışında olabilir.',
  '#N/A':
    'Aranan değer tabloda bulunamadı. Arama kriterini, arama aralığını ve tam eşleşme (0 / FALSE) parametresini kontrol et.',
  '#DIV/0!':
    'Sıfıra veya boş bir hücreye bölme hatası oluştu (#DIV/0!). Bölen hücrenin sıfır olmadığından emin ol.',
  '#NUM!':
    'Geçersiz argüman veya sayısal taşma hatası (Calc kodu: Err:502 / Err:503). Örneğin negatif bir sayının karekökünü almak gibi.',
  '#ERROR!':
    'Formül sözdizimi hatası (Calc kodu: Err:508 / Err:509)! Parantezleri, çift tırnakları ve argüman ayırıcısı olarak virgül (,) değil noktalı virgül (;) kullandığını kontrol et.',
  '#CYCLE!':
    'Döngüsel başvuru hatası (Calc kodu: Err:522)! Bir formül doğrudan ya da dolaylı olarak kendi hücresine başvuruyor.',
  '#LIC!':
    'Hesaplama motoru lisans hatası oluştu.',
};

export function getTurkishErrorExplanation(errorCode: string): string {
  const normalized = errorCode.trim().toUpperCase();
  return (
    ERROR_EXPLANATIONS[normalized] ??
    `Calc hesaplama hatası oluştu (${errorCode}). Formülün sözdizimini ve noktalı virgül (;) ayırıcısını kontrol et.`
  );
}
