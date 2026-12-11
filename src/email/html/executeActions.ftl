<#outputformat "plainText">
<#assign requiredActionsText><#if requiredActions??><#list requiredActions><#items as action>${msg("requiredAction.${action}")}<#sep>, </#sep></#items></#list></#if></#assign>
</#outputformat>
<#import "template.ftl" as layout>
<@layout.linkEmail key="optimceExecuteActions" intro=msg("optimceExecuteActionsIntro", requiredActionsText) href=link />
