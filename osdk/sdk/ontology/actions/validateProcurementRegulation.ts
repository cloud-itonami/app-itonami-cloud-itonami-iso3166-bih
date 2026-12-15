import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateProcurementRegulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    regulationId: {
      displayName: 'RegulationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulationTitle: {
      displayName: 'RegulationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    thresholdValue: {
      displayName: 'ThresholdValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Validate a procurement regulation against its cited source and threshold values.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory: ActionParam.PrimitiveType<'boolean'>;

    readonly regulationId: ActionParam.PrimitiveType<'string'>;

    readonly regulationTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly thresholdValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate a procurement regulation against its cited source and threshold values.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateProcurementRegulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateProcurementRegulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate a procurement regulation against its cited source and threshold values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMandatory
 * @param {ActionParam.PrimitiveType<"string">} regulationId
 * @param {ActionParam.PrimitiveType<"string">} regulationTitle
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"double">} thresholdValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateProcurementRegulation extends ActionDefinition<validateProcurementRegulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateProcurementRegulation';
    description: 'Validate a procurement regulation against its cited source and threshold values.';
    displayName: 'Validate Procurement Regulation';
    modifiedEntities: {
      ProcurementRegulation: {
        created: true;
        modified: false;
      };
    };
    parameters: validateProcurementRegulation.ParamsDefinition;
    rid: 'ri.action.validate-procurement-regulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-procurement-regulation';

    signatures: validateProcurementRegulation.Signatures;
  };
  apiName: 'validateProcurementRegulation';
  type: 'action';
  unsanitizedApiName: 'validate-procurement-regulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateProcurementRegulation: validateProcurementRegulation = {
  apiName: 'validateProcurementRegulation',
  type: 'action',
  unsanitizedApiName: 'validate-procurement-regulation',
  osdkMetadata: $osdkMetadata,
};
