import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CropVariety } from './CropVariety.js';
import type { FieldRobot } from './FieldRobot.js';
import type { HarvestRecord } from './HarvestRecord.js';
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

export namespace CropPlot {
  export type PropertyKeys =
    | 'areaHectares'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'irrigationAvailable'
    | 'lastSoilTestDate'
    | 'plotName'
    | 'soilType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatingRobot: $SingleLinkAccessor<FieldRobot>;
    readonly sourcePlot: $SingleLinkAccessor<HarvestRecord>;
    readonly varietyRecords: CropVariety.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AreaHectares'
     */
    readonly areaHectares: $PropType['double'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IrrigationAvailable'
     */
    readonly irrigationAvailable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSoilTestDate'
     */
    readonly lastSoilTestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlotName'
     */
    readonly plotName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoilType'
     */
    readonly soilType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CropPlot, CropPlot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropPlot.Props = keyof CropPlot.Props,
  > = $Osdk.Instance<CropPlot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropPlot.Props = keyof CropPlot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CropPlot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CropPlot';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CropPlot.ObjectSet;
    props: CropPlot.Props;
    linksType: CropPlot.Links;
    strictProps: CropPlot.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CropPlot';
    description: 'A physical field plot managed by the grower, containing one or more crop varieties with associated soil and yield data.';
    displayName: 'Crop Plot';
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
      operatingRobot: $ObjectMetadata.Link<FieldRobot, false>;
      sourcePlot: $ObjectMetadata.Link<HarvestRecord, false>;
      varietyRecords: $ObjectMetadata.Link<CropVariety, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AreaHectares'
       */
      areaHectares: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IrrigationAvailable'
       */
      irrigationAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSoilTestDate'
       */
      lastSoilTestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlotName'
       */
      plotName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoilType'
       */
      soilType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CropPlot';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CropPlot = {
  type: 'object',
  apiName: 'CropPlot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CropPlot',
  },
} satisfies CropPlot & { internalDoNotUseMetadata: { rid: string } } as CropPlot;
