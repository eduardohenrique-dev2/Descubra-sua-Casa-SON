/* =========================================================
   CONFIG.JS
   Único arquivo que você precisa editar para publicar o site.
   ========================================================= */

/* 1) Senha simples para acessar o painel administrativo (admin.html).
   Isso é uma proteção básica de UI, não uma autenticação real. */
const ADMIN_PASSWORD = 'son-lideres-2026';

/* 2) Links de convite (grupo/WhatsApp) de cada Casa */
const HOUSE_LINKS = {
  aguia: 'https://chat.whatsapp.com/SEU-LINK-AGUIA',
  grao:  'https://chat.whatsapp.com/SEU-LINK-GRAO',
  cruz:  'https://chat.whatsapp.com/SEU-LINK-CRUZ'
};

/* 3) Imagens reais dos escudos (opcional).
   Coloque os arquivos em /images/houses/. Se não existirem,
   o ícone SVG definido em quiz-data.js é usado automaticamente. */
const HOUSE_IMAGES = {
  aguia: 'images/houses/aguia.png',
  grao:  'images/houses/grao.png',
  cruz:  'images/houses/cruz.png'
};
