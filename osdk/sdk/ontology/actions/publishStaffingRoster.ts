import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishStaffingRoster {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agencyName: {
      displayName: 'AgencyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coveragePeriodEnd: {
      displayName: 'CoveragePeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    coveragePeriodStart: {
      displayName: 'CoveragePeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rosterId: {
      displayName: 'RosterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalShifts: {
      displayName: 'TotalShifts';
      multiplicity: false;
      nullable: true;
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
   * Publishes a staffing roster for a given coverage period, requiring governor approval before activation.
   */
  export interface Params {
    readonly agencyName: ActionParam.PrimitiveType<'string'>;

    readonly coveragePeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly coveragePeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rosterId: ActionParam.PrimitiveType<'string'>;

    readonly totalShifts?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a staffing roster for a given coverage period, requiring governor approval before activation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishStaffingRoster.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishStaffingRoster.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a staffing roster for a given coverage period, requiring governor approval before activation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agencyName
 * @param {ActionParam.PrimitiveType<"timestamp">} coveragePeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} coveragePeriodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} rosterId
 * @param {ActionParam.PrimitiveType<"integer">} [totalShifts]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishStaffingRoster extends ActionDefinition<publishStaffingRoster.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishStaffingRoster';
    description: 'Publishes a staffing roster for a given coverage period, requiring governor approval before activation.';
    displayName: 'Publish Staffing Roster';
    modifiedEntities: {
      StaffingRoster: {
        created: true;
        modified: false;
      };
    };
    parameters: publishStaffingRoster.ParamsDefinition;
    rid: 'ri.action.publish-staffing-roster';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-staffing-roster';

    signatures: publishStaffingRoster.Signatures;
  };
  apiName: 'publishStaffingRoster';
  type: 'action';
  unsanitizedApiName: 'publish-staffing-roster';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishStaffingRoster: publishStaffingRoster = {
  apiName: 'publishStaffingRoster',
  type: 'action',
  unsanitizedApiName: 'publish-staffing-roster',
  osdkMetadata: $osdkMetadata,
};
