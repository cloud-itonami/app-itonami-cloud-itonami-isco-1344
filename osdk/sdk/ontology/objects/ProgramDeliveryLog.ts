import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StaffingRoster } from './StaffingRoster.js';
import type { CorrespondenceDraft } from './CorrespondenceDraft.js';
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

export namespace ProgramDeliveryLog {
  export type PropertyKeys =
    | 'createdAt'
    | 'deliveryNotes'
    | 'draftId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'logId'
    | 'participantCount'
    | 'programCode'
    | 'rosterId'
    | 'serviceDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly draft: $SingleLinkAccessor<CorrespondenceDraft>;
    readonly roster: $SingleLinkAccessor<StaffingRoster>;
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
     *   display name: 'DeliveryNotes'
     */
    readonly deliveryNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftId'
     */
    readonly draftId: $PropType['string'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogId'
     */
    readonly logId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ParticipantCount'
     */
    readonly participantCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgramCode'
     */
    readonly programCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RosterId'
     */
    readonly rosterId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceDate'
     */
    readonly serviceDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProgramDeliveryLog, ProgramDeliveryLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProgramDeliveryLog.Props = keyof ProgramDeliveryLog.Props,
  > = $Osdk.Instance<ProgramDeliveryLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProgramDeliveryLog.Props = keyof ProgramDeliveryLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProgramDeliveryLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProgramDeliveryLog';
  primaryKeyApiName: 'logId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProgramDeliveryLog.ObjectSet;
    props: ProgramDeliveryLog.Props;
    linksType: ProgramDeliveryLog.Links;
    strictProps: ProgramDeliveryLog.StrictProps;
    requiredProps: 'logId';
    apiName: 'ProgramDeliveryLog';
    description: 'A record of service delivery data for welfare programs, logged by the administrative actor.';
    displayName: 'Program Delivery Log';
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
      draft: $ObjectMetadata.Link<CorrespondenceDraft, false>;
      roster: $ObjectMetadata.Link<StaffingRoster, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logId';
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
       *   display name: 'DeliveryNotes'
       */
      deliveryNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftId'
       */
      draftId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogId'
       */
      logId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParticipantCount'
       */
      participantCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramCode'
       */
      programCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RosterId'
       */
      rosterId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceDate'
       */
      serviceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ProgramDeliveryLog';
    status: 'ACTIVE';
    titleProperty: 'logId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProgramDeliveryLog = {
  type: 'object',
  apiName: 'ProgramDeliveryLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProgramDeliveryLog',
  },
} satisfies ProgramDeliveryLog & { internalDoNotUseMetadata: { rid: string } } as ProgramDeliveryLog;
