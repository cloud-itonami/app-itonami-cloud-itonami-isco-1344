import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProgramDeliveryLog } from './ProgramDeliveryLog.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CorrespondenceDraft {
  export type PropertyKeys =
    | 'createdAt'
    | 'draftBody'
    | 'draftId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSent'
    | 'recipientAgency'
    | 'subjectLine'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly referencedLogs: ProgramDeliveryLog.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftBody'
     */
    readonly draftBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftId'
     */
    readonly draftId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSent'
     */
    readonly isSent: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientAgency'
     */
    readonly recipientAgency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubjectLine'
     */
    readonly subjectLine: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CorrespondenceDraft, CorrespondenceDraft.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CorrespondenceDraft.Props = keyof CorrespondenceDraft.Props,
  > = $Osdk.Instance<CorrespondenceDraft, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CorrespondenceDraft.Props = keyof CorrespondenceDraft.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CorrespondenceDraft extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CorrespondenceDraft';
  primaryKeyApiName: 'draftId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CorrespondenceDraft.ObjectSet;
    props: CorrespondenceDraft.Props;
    linksType: CorrespondenceDraft.Links;
    strictProps: CorrespondenceDraft.StrictProps;
    requiredProps: 'draftId';
    apiName: 'CorrespondenceDraft';
    description: 'An internal or inter-agency communication draft produced by the administrative actor for human review.';
    displayName: 'Correspondence Draft';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      referencedLogs: $ObjectMetadata.Link<ProgramDeliveryLog, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'draftId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftBody'
       */
      draftBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftId'
       */
      draftId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSent'
       */
      isSent: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientAgency'
       */
      recipientAgency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubjectLine'
       */
      subjectLine: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CorrespondenceDraft';
    status: 'ACTIVE';
    titleProperty: 'draftId';
    type: 'object';
    visibility: undefined;
  };
}

export const CorrespondenceDraft = {
  type: 'object',
  apiName: 'CorrespondenceDraft',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'draftId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CorrespondenceDraft',
  },
} satisfies CorrespondenceDraft & { internalDoNotUseMetadata: { rid: string } } as CorrespondenceDraft;
