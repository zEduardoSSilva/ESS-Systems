// Dados do site que aparecem em mais de um lugar. Troque só aqui.
window.SITE = {
  // Endereço público, sem barra no final. Muda aqui quando houver domínio próprio.
  "endereco": "https://nexus-system-ess.duckdns.org",
  // WhatsApp com 55 e DDD, só números. Vazio ou de exemplo: o botão fixo e o
  // pedido de orçamento ficam fora do site.
  "whatsapp": "",
  // Os contatos abaixo aparecem na seção Contato. O que estiver vazio não aparece.
  "email": "",
  "linkedin": "",
  "github": "https://github.com/zEduardoSSilva"
};

// Link do WhatsApp com a mensagem pronta, ou "" enquanto não houver número real.
window.linkWhatsApp = (mensagem) => {
  const numero = String(window.SITE.whatsapp || "").replace(/\D/g, "");
  if (!/^55[1-9]\d{9,10}$/.test(numero)) return "";
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
};
