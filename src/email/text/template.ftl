<#ftl output_format="plainText">
<#-- The text/plain twin of html/template.ftl's linkEmail: same message keys. -->
<#macro linkEmail key intro href>
${intro}

${msg(key + "Instruction", linkExpirationFormatter(linkExpiration))}

${href}

${msg(key + "Ignore")}

--
${msg("optimceFooter")}
</#macro>
