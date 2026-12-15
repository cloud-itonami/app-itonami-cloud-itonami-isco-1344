import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeActorSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionCount: {
      displayName: 'ActionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    actorIdentity: {
      displayName: 'ActorIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endedAt: {
      displayName: 'EndedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagId: {
      displayName: 'FlagId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceCompliant: {
      displayName: 'GovernanceCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Terminates an active welfare actor session and records the governance compliance summary.
   */
  export interface Params {
    readonly actionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly actorIdentity: ActionParam.PrimitiveType<'string'>;

    readonly approvalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Terminates an active welfare actor session and records the governance compliance summary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeActorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeActorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Terminates an active welfare actor session and records the governance compliance summary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [actionCount]
 * @param {ActionParam.PrimitiveType<"string">} actorIdentity
 * @param {ActionParam.PrimitiveType<"string">} [approvalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endedAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [flagId]
 * @param {ActionParam.PrimitiveType<"boolean">} [governanceCompliant]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeActorSession extends ActionDefinition<closeActorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeActorSession';
    description: 'Terminates an active welfare actor session and records the governance compliance summary.';
    displayName: 'Close Actor Session';
    modifiedEntities: {
      WelfareActorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: closeActorSession.ParamsDefinition;
    rid: 'ri.action.close-actor-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-actor-session';

    signatures: closeActorSession.Signatures;
  };
  apiName: 'closeActorSession';
  type: 'action';
  unsanitizedApiName: 'close-actor-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeActorSession: closeActorSession = {
  apiName: 'closeActorSession',
  type: 'action',
  unsanitizedApiName: 'close-actor-session',
  osdkMetadata: $osdkMetadata,
};
