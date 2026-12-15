import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProgramDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryNotes: {
      displayName: 'DeliveryNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    draftId: {
      displayName: 'DraftId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    participantCount: {
      displayName: 'ParticipantCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    programCode: {
      displayName: 'ProgramCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rosterId: {
      displayName: 'RosterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    serviceDate: {
      displayName: 'ServiceDate';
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
   * Records a service delivery event with participant count and delivery notes for audit trail purposes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly draftId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly participantCount: ActionParam.PrimitiveType<'integer'>;

    readonly programCode: ActionParam.PrimitiveType<'string'>;

    readonly rosterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serviceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a service delivery event with participant count and delivery notes for audit trail purposes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProgramDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProgramDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a service delivery event with participant count and delivery notes for audit trail purposes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deliveryNotes]
 * @param {ActionParam.PrimitiveType<"string">} [draftId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"integer">} participantCount
 * @param {ActionParam.PrimitiveType<"string">} programCode
 * @param {ActionParam.PrimitiveType<"string">} [rosterId]
 * @param {ActionParam.PrimitiveType<"timestamp">} serviceDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logProgramDelivery extends ActionDefinition<logProgramDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProgramDelivery';
    description: 'Records a service delivery event with participant count and delivery notes for audit trail purposes.';
    displayName: 'Log Program Delivery';
    modifiedEntities: {
      ProgramDeliveryLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logProgramDelivery.ParamsDefinition;
    rid: 'ri.action.log-program-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-program-delivery';

    signatures: logProgramDelivery.Signatures;
  };
  apiName: 'logProgramDelivery';
  type: 'action';
  unsanitizedApiName: 'log-program-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProgramDelivery: logProgramDelivery = {
  apiName: 'logProgramDelivery',
  type: 'action',
  unsanitizedApiName: 'log-program-delivery',
  osdkMetadata: $osdkMetadata,
};
