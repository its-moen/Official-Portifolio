/* SocialLink.js */

function renderSocialLink(s) {
  return `
    <a href="${s.href}" class="social-link social-${s.icon}" data-cursor="hover">
      ${icon(s.icon)}
      <span>${s.label}</span>
    </a>`;
}
