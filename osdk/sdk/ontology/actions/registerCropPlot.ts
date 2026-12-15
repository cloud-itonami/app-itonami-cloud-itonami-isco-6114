import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCropPlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    irrigationAvailable: {
      displayName: 'IrrigationAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSoilTestDate: {
      displayName: 'LastSoilTestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plotName: {
      displayName: 'PlotName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soilType: {
      displayName: 'SoilType';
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
   * Register a new field plot with soil data, area measurement, and irrigation status into the grower's operating record.
   */
  export interface Params {
    readonly areaHectares: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly irrigationAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSoilTestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plotName: ActionParam.PrimitiveType<'string'>;

    readonly soilType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new field plot with soil data, area measurement, and irrigation status into the grower's operating record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCropPlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCropPlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new field plot with soil data, area measurement, and irrigation status into the grower's operating record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [irrigationAvailable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSoilTestDate]
 * @param {ActionParam.PrimitiveType<"string">} plotName
 * @param {ActionParam.PrimitiveType<"string">} soilType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCropPlot extends ActionDefinition<registerCropPlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCropPlot';
    description: "Register a new field plot with soil data, area measurement, and irrigation status into the grower's operating record.";
    displayName: 'Register Crop Plot';
    modifiedEntities: {
      CropPlot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCropPlot.ParamsDefinition;
    rid: 'ri.action.register-crop-plot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-crop-plot';

    signatures: registerCropPlot.Signatures;
  };
  apiName: 'registerCropPlot';
  type: 'action';
  unsanitizedApiName: 'register-crop-plot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCropPlot: registerCropPlot = {
  apiName: 'registerCropPlot',
  type: 'action',
  unsanitizedApiName: 'register-crop-plot',
  osdkMetadata: $osdkMetadata,
};
