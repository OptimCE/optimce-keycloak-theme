import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

// Account linking by email: only reachable when the realm has SMTP configured
// (otherwise Keycloak falls back to re-entering the password).
const { KcPageStory } = createKcPageStory({ pageId: "login-idp-link-email.ftl" });

const meta = {
    title: "login/login-idp-link-email.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => <KcPageStory kcContext={{ idpAlias: "Google" }} />
};

export const French: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                idpAlias: "Google",
                locale: { currentLanguageTag: "fr" }
            }}
        />
    )
};
