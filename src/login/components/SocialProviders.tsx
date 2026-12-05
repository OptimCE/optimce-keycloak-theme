/**
 * The realm's social login providers (Google, Microsoft, Facebook, ...), one
 * full-width button each, in the order Keycloak sends them (each provider's
 * `guiOrder`).
 *
 * Fully dynamic: Keycloak lists in `kcContext.social.providers` exactly the
 * providers that are enabled and not hidden on the login page, so this renders
 * whatever the environment configured (keycloak/realm-sync/sync-realm.sh in the
 * monorepo) - and nothing at all, not even the divider, when there is none.
 *
 * Why not Keycloakify's stock block: with `doUseDefaultCss={false}` its
 * `kcFormSocialAccount*` class keys are emitted literally and nothing styles
 * them, and its `iconClasses` are FontAwesome classes (`fa fa-google`) for a
 * font this theme never loads, so the icons rendered empty.
 *
 * The brand marks are inline SVG, unaltered, as the providers' guidelines ask.
 * Any other provider gets a neutral initial badge.
 */
import type { JSX } from "keycloakify/tools/JSX";
import type { I18n } from "../i18n";

export type SocialProvider = {
    alias: string;
    providerId: string;
    displayName: string;
    loginUrl: string;
};

/**
 * `placement`:
 * - "after" (default): below the password form, under the divider "Or sign in
 *   with". The ordinary login page.
 * - "first": above the password form, followed by the divider "Or use your
 *   password". For a re-login (step-up) of an account linked to a provider:
 *   Keycloak then lists ONLY the providers that account is linked to, so these
 *   buttons are the way that user signed in, and a social-only account has no
 *   password at all.
 */
export default function SocialProviders(props: {
    providers: SocialProvider[] | undefined;
    i18n: I18n;
    placement?: "after" | "first";
}) {
    const { providers, i18n, placement = "after" } = props;
    const { msg, msgStr } = i18n;

    if (providers === undefined || providers.length === 0) {
        return null;
    }

    // "Continue with {0}": split around the placeholder so the provider name is
    // rendered as text (escaped by React), never injected into an HTML string.
    const [before, after = ""] = msgStr("socialContinueWith").split("{0}");

    const first = placement === "first";

    return (
        <div id="kc-social-providers" className={first ? "optimce-social optimce-social--first" : "optimce-social"}>
            {!first && (
                <p className="optimce-social__divider">
                    <span>{msg("identity-provider-login-label")}</span>
                </p>
            )}
            <ul className="optimce-social__list">
                {providers.map(provider => (
                    <li key={provider.alias}>
                        <a id={`social-${provider.alias}`} className="optimce-social__button" href={provider.loginUrl}>
                            <ProviderLogo providerId={provider.providerId} displayName={provider.displayName} />
                            <span className="optimce-social__label">
                                {before}
                                {provider.displayName}
                                {after}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
            {first && (
                <p className="optimce-social__divider optimce-social__divider--below">
                    <span>{msg("socialOrUsePassword")}</span>
                </p>
            )}
        </div>
    );
}

function ProviderLogo(props: { providerId: string; displayName: string }): JSX.Element {
    const { providerId, displayName } = props;

    const logo = LOGOS[providerId];
    if (logo !== undefined) {
        return (
            <span className="optimce-social__logo" aria-hidden="true">
                {logo}
            </span>
        );
    }

    return (
        <span className="optimce-social__logo optimce-social__logo--initial" aria-hidden="true">
            {(displayName.trim()[0] ?? "?").toUpperCase()}
        </span>
    );
}

const LOGOS: Record<string, JSX.Element> = {
    google: (
        <svg viewBox="0 0 48 48" focusable="false">
            <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
                fill="#FBBC05"
                d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
            />
            <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
        </svg>
    ),
    microsoft: (
        <svg viewBox="0 0 21 21" focusable="false">
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
            <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
        </svg>
    ),
    facebook: (
        <svg viewBox="0 0 24 24" focusable="false">
            <path
                fill="#1877F2"
                d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"
            />
            <path
                fill="#FFFFFF"
                d="m16.671 15.563.532-3.49h-3.328v-2.25c0-.949.465-1.874 1.956-1.874h1.513V4.996s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669v2.642H7.078v3.49h3.047V24a12.1 12.1 0 0 0 3.75 0v-8.437z"
            />
        </svg>
    )
};
