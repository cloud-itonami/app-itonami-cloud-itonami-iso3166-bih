import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveStatuteProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    articleNumber: {
      displayName: 'ArticleNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    chapterNumber: {
      displayName: 'ChapterNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cultureItemId: {
      displayName: 'CultureItemId';
      multiplicity: false;
      nullable: true;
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
    isBinding: {
      displayName: 'IsBinding';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procedureId: {
      displayName: 'ProcedureId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionText: {
      displayName: 'ProvisionText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulationId: {
      displayName: 'RegulationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Mark a statute provision as no longer binding or superseded.
   */
  export interface Params {
    readonly articleNumber: ActionParam.PrimitiveType<'integer'>;

    readonly chapterNumber: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cultureItemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBinding?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procedureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly provisionId: ActionParam.PrimitiveType<'string'>;

    readonly provisionText: ActionParam.PrimitiveType<'string'>;

    readonly regulationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a statute provision as no longer binding or superseded.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveStatuteProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveStatuteProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a statute provision as no longer binding or superseded.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} articleNumber
 * @param {ActionParam.PrimitiveType<"integer">} chapterNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cultureItemId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBinding]
 * @param {ActionParam.PrimitiveType<"string">} [procedureId]
 * @param {ActionParam.PrimitiveType<"string">} provisionId
 * @param {ActionParam.PrimitiveType<"string">} provisionText
 * @param {ActionParam.PrimitiveType<"string">} [regulationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archiveStatuteProvision extends ActionDefinition<archiveStatuteProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveStatuteProvision';
    description: 'Mark a statute provision as no longer binding or superseded.';
    displayName: 'Archive Statute Provision';
    modifiedEntities: {
      StatuteProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveStatuteProvision.ParamsDefinition;
    rid: 'ri.action.archive-statute-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-statute-provision';

    signatures: archiveStatuteProvision.Signatures;
  };
  apiName: 'archiveStatuteProvision';
  type: 'action';
  unsanitizedApiName: 'archive-statute-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveStatuteProvision: archiveStatuteProvision = {
  apiName: 'archiveStatuteProvision',
  type: 'action',
  unsanitizedApiName: 'archive-statute-provision',
  osdkMetadata: $osdkMetadata,
};
