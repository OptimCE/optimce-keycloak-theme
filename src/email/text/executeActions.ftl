<#ftl output_format="plainText">
<#assign requiredActionsText><#if requiredActions??><#list requiredActions><#items as action>${msg("requiredAction.${action}")}<#sep>, </#sep></#items></#list></#if></#assign>
<#import "template.ftl" as layout>
<@layout.linkEmail key="optimceExecuteActions" intro=msg("optimceExecuteActionsIntro", requiredActionsText) href=link />
