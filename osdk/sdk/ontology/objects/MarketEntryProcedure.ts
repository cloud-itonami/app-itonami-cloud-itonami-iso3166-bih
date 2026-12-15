import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryPhase } from './MarketEntryPhase.js';
import type { StatuteProvision } from './StatuteProvision.js';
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

export namespace MarketEntryProcedure {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedDurationDays'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastUpdated'
    | 'phaseCount'
    | 'procedureId'
    | 'procedureName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly phases: MarketEntryPhase.ObjectSet;
    readonly referencedProvisions: StatuteProvision.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationDays'
     */
    readonly estimatedDurationDays: $PropType['integer'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseCount'
     */
    readonly phaseCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureId'
     */
    readonly procedureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProcedureName'
     */
    readonly procedureName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MarketEntryProcedure, MarketEntryProcedure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryProcedure.Props = keyof MarketEntryProcedure.Props,
  > = $Osdk.Instance<MarketEntryProcedure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryProcedure.Props = keyof MarketEntryProcedure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryProcedure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryProcedure';
  primaryKeyApiName: 'procedureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryProcedure.ObjectSet;
    props: MarketEntryProcedure.Props;
    linksType: MarketEntryProcedure.Links;
    strictProps: MarketEntryProcedure.StrictProps;
    requiredProps: 'procedureId';
    apiName: 'MarketEntryProcedure';
    description: 'A formal procedure for entering the BiH market, covering registration, licensing, and tax obligations.';
    displayName: 'Market Entry Procedure';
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
      phases: $ObjectMetadata.Link<MarketEntryPhase, true>;
      referencedProvisions: $ObjectMetadata.Link<StatuteProvision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'procedureId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationDays'
       */
      estimatedDurationDays: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseCount'
       */
      phaseCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureId'
       */
      procedureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureName'
       */
      procedureName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MarketEntryProcedure';
    status: 'ACTIVE';
    titleProperty: 'procedureId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryProcedure = {
  type: 'object',
  apiName: 'MarketEntryProcedure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'procedureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryProcedure',
  },
} satisfies MarketEntryProcedure & { internalDoNotUseMetadata: { rid: string } } as MarketEntryProcedure;
