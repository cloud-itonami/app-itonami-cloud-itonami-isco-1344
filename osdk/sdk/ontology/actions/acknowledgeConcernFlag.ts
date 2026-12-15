import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeConcernFlag {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernType: {
      displayName: 'ConcernType';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flaggedAt: {
      displayName: 'FlaggedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    flaggingActorId: {
      displayName: 'FlaggingActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    flagId: {
      displayName: 'FlagId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAcknowledged: {
      displayName: 'IsAcknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Marks a safety concern flag as acknowledged by a human caseworker, closing the administrative loop.
   */
  export interface Params {
    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly flaggingActorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a safety concern flag as acknowledged by a human caseworker, closing the administrative loop.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeConcernFlag.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeConcernFlag.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a safety concern flag as acknowledged by a human caseworker, closing the administrative loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} flaggedAt
 * @param {ActionParam.PrimitiveType<"string">} [flaggingActorId]
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAcknowledged]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeConcernFlag extends ActionDefinition<acknowledgeConcernFlag.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeConcernFlag';
    description: 'Marks a safety concern flag as acknowledged by a human caseworker, closing the administrative loop.';
    displayName: 'Acknowledge Concern Flag';
    modifiedEntities: {
      SafetyConcernFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeConcernFlag.ParamsDefinition;
    rid: 'ri.action.acknowledge-concern-flag';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-concern-flag';

    signatures: acknowledgeConcernFlag.Signatures;
  };
  apiName: 'acknowledgeConcernFlag';
  type: 'action';
  unsanitizedApiName: 'acknowledge-concern-flag';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeConcernFlag: acknowledgeConcernFlag = {
  apiName: 'acknowledgeConcernFlag',
  type: 'action',
  unsanitizedApiName: 'acknowledge-concern-flag',
  osdkMetadata: $osdkMetadata,
};
