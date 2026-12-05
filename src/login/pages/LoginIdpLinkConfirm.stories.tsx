import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

// A social sign-in whose email already belongs to an account: link it (after
// re-entering that account's password) or review the profile instead.
const { KcPageStory } = createKcPageStory({ pageId: "login-idp-link-confirm.ftl" });

const meta = {
    title: "login/login-idp-link-confirm.ftl",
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
