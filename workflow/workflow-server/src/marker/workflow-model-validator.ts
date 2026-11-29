/********************************************************************************
 * Copyright (c) 2022-2023 STMicroelectronics and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the Eclipse Public License v. 2.0 which is available at
 * http://www.eclipse.org/legal/epl-2.0.
 *
 * This Source Code may also be made available under the following Secondary
 * Licenses when the conditions for such availability set forth in the Eclipse
 * Public License v. 2.0 are satisfied: GNU General Public License, version 2
 * with the GNU Classpath Exception which is available at
 * https://www.gnu.org/software/classpath/license.html.
 *
 * SPDX-License-Identifier: EPL-2.0 OR GPL-2.0 WITH Classpath-exception-2.0
 ********************************************************************************/
import { AbstractModelValidator, GModelElement, Marker, MarkerKind, ModelState } from '@eclipse-glsp/server';
import { inject, injectable } from 'inversify';
import { MetamodelNode } from '../metamodel-model';
import { ModelTypes } from '../util/model-types';

@injectable()
export class WorkflowModelValidator extends AbstractModelValidator {
    @inject(ModelState)
    protected readonly modelState: ModelState;

    override doLiveValidation(_element: GModelElement): Marker[] {
        return [];
    }

    override doBatchValidation(element: GModelElement): Marker[] {
        if (element === this.modelState.root) {
            const goalCount = this.modelState.index.getElements(ModelTypes.UN_SDG).length;
            if (goalCount !== 1) {
                return [
                    {
                        kind: MarkerKind.ERROR,
                        description: `A model must contain exactly one UN Sustainable Development Goal (found ${goalCount}).`,
                        elementId: element.id,
                        label: 'Invalid UN SDG count'
                    }
                ];
            }
        }
        if (!(element instanceof MetamodelNode)) {
            return [];
        }

        const markers: Marker[] = [];
        if (element.type === ModelTypes.TASK_ENTITY) {
            markers.push(...this.requireIncomingRelationship(element, ModelTypes.WANTS_TASK, 'Role'));
        } else if (element.type === ModelTypes.CAPABILITY) {
            markers.push(...this.requireIncomingRelationship(element, ModelTypes.WANTS_CAPABILITY, 'Role'));
        } else if (
            element.type === ModelTypes.HARD_GOAL ||
            element.type === ModelTypes.SOFT_GOAL ||
            element.type === ModelTypes.HARD_SUSTAINABILITY_GOAL ||
            element.type === ModelTypes.SOFT_SUSTAINABILITY_GOAL
        ) {
            markers.push(...this.requireIncomingRelationship(element, ModelTypes.WANTS_GOAL, 'Role'));
        } else if (element.type === ModelTypes.UN_SDG_TARGET) {
            markers.push(...this.requireIncomingRelationship(element, ModelTypes.CONTAINS_TARGET, 'UN Sustainable Development Goal'));
        } else if (element.type === ModelTypes.SUSTAINABILITY_CAPABILITY) {
            const integrationCount = this.modelState.index
                .getIncomingEdges(element)
                .filter(edge => edge.type === ModelTypes.INTEGRATES_CAPABILITY).length;
            if (integrationCount !== 1) {
                markers.push({
                    kind: MarkerKind.ERROR,
                    description:
                        'A Sustainability Capability must be integrated by exactly one Hard Sustainability Goal ' +
                        `(found ${integrationCount}).`,
                    elementId: element.id,
                    label: 'Invalid sustainability goal integration count'
                });
            }
        }

        return markers;
    }

    protected requireIncomingRelationship(
        element: MetamodelNode,
        relationType: string,
        sourceLabel: string
    ): Marker[] {
        const hasRelationship = this.modelState.index
            .getIncomingEdges(element)
            .some(edge => edge.type === relationType);
        if (hasRelationship) {
            return [];
        }
        return [
            {
                kind: MarkerKind.ERROR,
                description: `A ${element.type.replace(/_/g, ' ')} must be connected to at least one ${sourceLabel}.`,
                elementId: element.id,
                label: `Missing ${sourceLabel} relationship`
            }
        ];
    }
}
