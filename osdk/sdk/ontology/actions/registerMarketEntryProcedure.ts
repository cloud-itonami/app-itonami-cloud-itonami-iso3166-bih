import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketEntryProcedure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedDurationDays: {
      displayName: 'EstimatedDurationDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    phaseCount: {
      displayName: 'PhaseCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    procedureId: {
      displayName: 'ProcedureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureName: {
      displayName: 'ProcedureName';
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
   * Create a new market-entry procedure record with initial phase definitions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationDays: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly phaseCount: ActionParam.PrimitiveType<'integer'>;

    readonly procedureId: ActionParam.PrimitiveType<'string'>;

    readonly procedureName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new market-entry procedure record with initial phase definitions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketEntryProcedure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketEntryProcedure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new market-entry procedure record with initial phase definitions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationDays
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} phaseCount
 * @param {ActionParam.PrimitiveType<"string">} procedureId
 * @param {ActionParam.PrimitiveType<"string">} procedureName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketEntryProcedure extends ActionDefinition<registerMarketEntryProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketEntryProcedure';
    description: 'Create a new market-entry procedure record with initial phase definitions.';
    displayName: 'Register Market Entry Procedure';
    modifiedEntities: {
      MarketEntryProcedure: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketEntryProcedure.ParamsDefinition;
    rid: 'ri.action.register-market-entry-procedure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-entry-procedure';

    signatures: registerMarketEntryProcedure.Signatures;
  };
  apiName: 'registerMarketEntryProcedure';
  type: 'action';
  unsanitizedApiName: 'register-market-entry-procedure';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketEntryProcedure: registerMarketEntryProcedure = {
  apiName: 'registerMarketEntryProcedure',
  type: 'action',
  unsanitizedApiName: 'register-market-entry-procedure',
  osdkMetadata: $osdkMetadata,
};
