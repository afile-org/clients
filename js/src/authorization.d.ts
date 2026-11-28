import type { FetchOptions } from './agent.js';

export interface AgentGrant {
  origin: string;
  clientId: string;
  connectionId: string;
  accessToken: string;
  expiresAt: number;
  refreshToken?: string;
  resource?: string;
}

export interface Pairing {
  authorizationURL: string;
  /** Finish once, in the host session where the owner started this flow. */
  finish(callbackAddress: string): Promise<AgentGrant>;
}

interface PairingOptions extends FetchOptions {
  redirectUri: string;
  persistent?: boolean;
}

export function validateAgentName(name: string): string;
export function registerAgentClient(origin: string, options: PairingOptions & { name: string }): Promise<string>;
export function beginAgentConnection(
  origin: string,
  options: PairingOptions & { clientId: string; resource?: string },
): Promise<Pairing>;
export function renewAgentConnection(
  grant: AgentGrant,
  options?: FetchOptions & { beforeExchange?: () => void | Promise<void> },
): Promise<AgentGrant & { refreshToken: string }>;
