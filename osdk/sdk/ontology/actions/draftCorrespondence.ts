import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftCorrespondence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftBody: {
      displayName: 'DraftBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftId: {
      displayName: 'DraftId';
      multiplicity: false;
      nullable: false;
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
    isSent: {
      displayName: 'IsSent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recipientAgency: {
      displayName: 'RecipientAgency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subjectLine: {
      displayName: 'SubjectLine';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates an internal or inter-agency correspondence draft for human review before sending.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftBody: ActionParam.PrimitiveType<'string'>;

    readonly draftId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recipientAgency: ActionParam.PrimitiveType<'string'>;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an internal or inter-agency correspondence draft for human review before sending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftCorrespondence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftCorrespondence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an internal or inter-agency correspondence draft for human review before sending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} draftBody
 * @param {ActionParam.PrimitiveType<"string">} draftId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSent]
 * @param {ActionParam.PrimitiveType<"string">} recipientAgency
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftCorrespondence extends ActionDefinition<draftCorrespondence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftCorrespondence';
    description: 'Creates an internal or inter-agency correspondence draft for human review before sending.';
    displayName: 'Draft Correspondence';
    modifiedEntities: {
      CorrespondenceDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: draftCorrespondence.ParamsDefinition;
    rid: 'ri.action.draft-correspondence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-correspondence';

    signatures: draftCorrespondence.Signatures;
  };
  apiName: 'draftCorrespondence';
  type: 'action';
  unsanitizedApiName: 'draft-correspondence';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftCorrespondence: draftCorrespondence = {
  apiName: 'draftCorrespondence',
  type: 'action',
  unsanitizedApiName: 'draft-correspondence',
  osdkMetadata: $osdkMetadata,
};
