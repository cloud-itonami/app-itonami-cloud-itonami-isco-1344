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

export namespace StaffingRoster {
  export type PropertyKeys =
    | 'agencyName'
    | 'coveragePeriodEnd'
    | 'coveragePeriodStart'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'rosterId'
    | 'totalShifts'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shiftLogs: ProgramDeliveryLog.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgencyName'
     */
    readonly agencyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoveragePeriodEnd'
     */
    readonly coveragePeriodEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoveragePeriodStart'
     */
    readonly coveragePeriodStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RosterId'
     */
    readonly rosterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalShifts'
     */
    readonly totalShifts: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StaffingRoster, StaffingRoster.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StaffingRoster.Props = keyof StaffingRoster.Props,
  > = $Osdk.Instance<StaffingRoster, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StaffingRoster.Props = keyof StaffingRoster.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StaffingRoster extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StaffingRoster';
  primaryKeyApiName: 'rosterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StaffingRoster.ObjectSet;
    props: StaffingRoster.Props;
    linksType: StaffingRoster.Links;
    strictProps: StaffingRoster.StrictProps;
    requiredProps: 'rosterId';
    apiName: 'StaffingRoster';
    description: 'A scheduling roster for welfare agency staff, managed by the administrative actor under governor approval.';
    displayName: 'Staffing Roster';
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
      shiftLogs: $ObjectMetadata.Link<ProgramDeliveryLog, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'rosterId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgencyName'
       */
      agencyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoveragePeriodEnd'
       */
      coveragePeriodEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoveragePeriodStart'
       */
      coveragePeriodStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RosterId'
       */
      rosterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalShifts'
       */
      totalShifts: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.StaffingRoster';
    status: 'ACTIVE';
    titleProperty: 'rosterId';
    type: 'object';
    visibility: undefined;
  };
}

export const StaffingRoster = {
  type: 'object',
  apiName: 'StaffingRoster',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'rosterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StaffingRoster',
  },
} satisfies StaffingRoster & { internalDoNotUseMetadata: { rid: string } } as StaffingRoster;
