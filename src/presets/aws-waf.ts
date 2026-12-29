import type { ContentSecurityPolicyConfig } from '../types';

/**
 * CSP directives for the AWS WAF JavaScript API
 *
 * This preset omits `script-src-elem` so script elements fall back to `script-src`.
 * If your policy already sets `script-src-elem`, add `https://*.awswaf.com` to it as well.
 *
 * @see https://docs.aws.amazon.com/waf/latest/developerguide/waf-javascript-api-csp.html
 */
export const CSP_PRESET_AWS_WAF = {
  'connect-src': `https://*.awswaf.com`,
  'script-src': `https://*.awswaf.com`,
} satisfies ContentSecurityPolicyConfig;
