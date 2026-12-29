// Whether the demo shows its chat: a wallet, a signed in account or TensorPass's free answers can take the
// next question (#2030). Gating on a connected account alone hid the form from a visitor with free answers.
import { answeringState } from '@tensorpass/aiconnect';
import type { ConnectionState } from '@tensorpass/aiconnect';

export const showsChat = (state: ConnectionState): boolean => answeringState(state) !== null;
