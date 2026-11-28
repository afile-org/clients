export type DetailType =
  | 'postal_address' | 'email' | 'phone' | 'membership' | 'secure_note'
  | 'api_key' | 'password' | 'id_number' | 'document';

export type SaveType = DetailType | 'payment_method';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'canceled' | 'unknown';

export interface Discovery {
  versions: string[];
  profiles: string[];
  operations: string[];
  api_base: string;
  save_detail_types?: DetailType[];
  owner_setup_url?: string;
  private_form_url?: string;
  provider_info_url?: string;
  directory_url?: string;
  mcp_endpoint?: string;
}

export interface PublicIntegration {
  kind: 'assistant' | 'merchant';
  id: string;
  name: string;
  operations: string[];
  regions?: string[];
}

export interface PublicDirectory {
  version: '0.1';
  operations: string[];
  integrations: PublicIntegration[];
}

export interface WebsiteFormLink {
  private_form_url: string;
  document_upload: boolean;
  membership_number?: true;
  id_number?: true;
}

export interface Invitation {
  request_id: string;
  state: 'awaiting_owner';
  review_url: string;
  expires_at: string;
}

export interface RequestState {
  request_id: string;
  state: 'awaiting_owner' | 'authorized' | 'dispatch_committed' | 'outcome_unknown'
    | 'declined' | 'canceled' | 'expired' | 'failed';
}

interface OperationResults {
  'vault.request_setup': { owner_status: 'ready' };
  'vault.save_detail': { detail_status: 'saved' };
  'payments.save_method': { detail_status: 'saved' };
  'orders.set_delivery_address': { order_id: string; delivery_address_status: 'accepted' };
  'orders.get_status': { order_id: string; order_status: OrderStatus };
}

export type Operation = keyof OperationResults;
type OrderOperation = 'orders.set_delivery_address' | 'orders.get_status';

export type ReceiptExpectation =
  | { operation: OrderOperation; orderId: string }
  | { operation: Exclude<Operation, OrderOperation>; orderId?: never };

export interface Receipt<O extends Operation = Operation> {
  request_id: string;
  state: 'confirmed';
  receipt_id: string;
  result: OperationResults[O];
}

export type RequestResponse<O extends Operation = Operation> = Invitation | RequestState | Receipt<O>;

interface RequestOptions {
  /** Reuse this key when retrying the same task. */
  idempotencyKey?: string;
}

interface OrderOptions extends RequestOptions {
  recipient: string;
  orderId: string;
}

interface ReadRequest {
  <E extends ReceiptExpectation>(id: string, expected: E): Promise<RequestResponse<E['operation']>>;
  (id: string, expected?: ReceiptExpectation): Promise<RequestResponse>;
}

export interface Agent {
  websiteFormLink(): WebsiteFormLink;
  ownerSetupLink(): { owner_setup_url: string };
  requestSetup(options?: RequestOptions): Promise<RequestResponse<'vault.request_setup'>>;
  requestSave(options: RequestOptions & { detailType: SaveType }): Promise<RequestResponse<'vault.save_detail'>>;
  requestAddress(options: OrderOptions & { reference?: string }): Promise<RequestResponse<'orders.set_delivery_address'>>;
  requestOrderStatus(options: OrderOptions): Promise<RequestResponse<'orders.get_status'>>;
  /** Supply the original task to validate its confirmed receipt after a restart. */
  status: ReadRequest;
  /** A request already completed when cancellation arrives can return a receipt. */
  cancel: ReadRequest;
  disconnect(id: string): Promise<{ state: 'disconnected' }>;
}

export interface FetchOptions {
  fetcher?: typeof fetch;
}

export class VaultError extends Error {
  constructor(status: number, code: string);
  status: number;
  code: string;
}

export function discover(origin: string, options?: FetchOptions): Promise<Discovery>;
export function getPublicDirectory(origin: string, options?: FetchOptions): Promise<PublicDirectory>;
export function privateWebsiteFormLink(origin: string, options?: FetchOptions): Promise<WebsiteFormLink>;
export function privateOwnerSetupLink(origin: string, options?: FetchOptions): Promise<{ owner_setup_url: string }>;
export function privateSaveLink(origin: string, detailType: SaveType, options?: FetchOptions): Promise<string>;
export function assistantInstructions(origin?: string, options?: FetchOptions): Promise<string>;
export function connectVault(origin: string, options: FetchOptions & { accessToken: string }): Promise<Agent>;
