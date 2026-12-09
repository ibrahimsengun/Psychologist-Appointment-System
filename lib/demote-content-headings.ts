// Editör içeriğindeki H1'leri H2'ye çevirir; sayfada tek H1 sayfa başlığı kalır.
// Kayıtlı içerik değişmez, yalnızca basılan HTML değişir.
export function demoteContentHeadings(html: string): string {
  return html.replace(/<(\/?)h1(?=[\s>])/gi, '<$1h2');
}
