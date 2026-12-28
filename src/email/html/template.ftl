<#--
  The chrome of every HTML email Keycloak sends: its own templates import this
  file by name, so even those this theme does not override get the header, the
  card and the footer.

  Same layout as the app's emails (notification-dispatch,
  templates/email/_layout.html): inline styles and a single table, because mail
  clients strip most CSS and Outlook renders with Word's engine. The logo is a
  PNG (clients do not render SVG) served by Keycloak from this theme's
  resources/. Many clients block remote images until the reader allows them:
  the name stays as text beside it, hence the empty alt.

  The green is the app's primary-600 (src/login/main.css): white text on it
  passes WCAG AA, which it does not on primary-500 (#43a047).
-->
<#assign brand = "#2e7d32">

<#macro emailLayout>
<!DOCTYPE html>
<html lang="${locale.language}" dir="${(ltr)?then('ltr','rtl')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>a { color: ${brand}; }</style>
</head>
<body style="margin:0;padding:0;">
<div style="margin:0;padding:24px 12px;background:#f4f5f7;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1f2933;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:8px;">
    <tr>
      <td style="padding:24px 28px 8px 28px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="padding-right:10px;"><img src="${url.resourcesUrl}/logo.png" width="31" height="30" alt="" style="display:block;border:0;"></td>
          <td style="font-size:18px;font-weight:600;color:${brand};">OptimCE</td>
        </tr></table>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 28px 24px 28px;font-size:15px;line-height:1.55;">
        <#nested>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 28px 24px 28px;font-size:12px;line-height:1.5;color:#616e7c;border-top:1px solid #e4e7eb;">
        ${msg("optimceFooter")}
      </td>
    </tr>
  </table>
</div>
</body>
</html>
</#macro>

<#macro paragraph margin="0 0 14px 0">
<p style="margin:${margin};"><#nested></p>
</#macro>

<#--
  An email whose point is one link: what happened, what to do and for how long,
  the button, and what to do if it was not you. `key` is the prefix of the
  message keys (messages_<locale>.properties); `intro` is already translated,
  because its arguments differ from one email to the next.
-->
<#macro linkEmail key intro href>
<@emailLayout>
<@paragraph>${intro}</@paragraph>
<@paragraph>${msg(key + "Instruction", linkExpirationFormatter(linkExpiration))}</@paragraph>
<@paragraph margin="22px 0 22px 0"><a href="${href}" style="display:inline-block;padding:10px 18px;background:${brand};color:#ffffff;text-decoration:none;border-radius:6px;font-weight:600;">${msg(key + "Button")}</a></@paragraph>
<@paragraph margin="0 0 6px 0">${msg(key + "Ignore")}</@paragraph>
</@emailLayout>
</#macro>
