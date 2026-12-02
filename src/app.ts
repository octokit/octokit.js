import {
  App as DefaultApp,
  createNodeMiddleware as appCreateNodeMiddleware,
} from "@octokit/app";
import {
  OAuthApp as DefaultOAuthApp,
  createNodeMiddleware as oauthCreateNodeMiddleware,
} from "@octokit/oauth-app";

import { Octokit } from "./octokit.js";

export const App = DefaultApp.defaults({ Octokit });
export type App = InstanceType<typeof App>;

export const OAuthApp = DefaultOAuthApp.defaults({ Octokit });
export type OAuthApp = InstanceType<typeof OAuthApp>;

type AppMiddlewareOptions = Parameters<typeof appCreateNodeMiddleware>[1];
type OAuthHandlerOptions = Parameters<typeof oauthCreateNodeMiddleware>[1];

export function createNodeMiddleware(
  app: App,
  options?: AppMiddlewareOptions,
): ReturnType<typeof appCreateNodeMiddleware>;
export function createNodeMiddleware(
  app: OAuthApp,
  options?: OAuthHandlerOptions,
): ReturnType<typeof oauthCreateNodeMiddleware>;
export function createNodeMiddleware(
  app: App | OAuthApp,
  options?: AppMiddlewareOptions | OAuthHandlerOptions,
) {
  if (app instanceof DefaultOAuthApp) {
    return oauthCreateNodeMiddleware(
      app as unknown as Parameters<typeof oauthCreateNodeMiddleware>[0],
      options as OAuthHandlerOptions,
    );
  }

  return appCreateNodeMiddleware(
    app as unknown as Parameters<typeof appCreateNodeMiddleware>[0],
    options as AppMiddlewareOptions,
  );
}
