/**
 * Copyright (c) 2024 EclipseSource and others.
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
 */
import { GLabel, GModelElement } from '@eclipse-glsp/server';
import { ElementTypeEntry, ElementTypesProvider, MarkdownMcpModelSerializer, McpLabelProvider } from '@eclipse-glsp/server-mcp/lib/common';
import { inject, injectable } from 'inversify';
import { MetamodelNode } from './metamodel-model';
import { ModelTypes } from './util/model-types';

const NODE_TYPE_ENTRIES: ElementTypeEntry[] = [
    {
        id: ModelTypes.ROLE,
        label: 'Role',
        description:
            'The WHO: a stakeholder or actor whose perspective the story represents, such as an end user, ' +
            'system administrator, or sustainability expert. Each Task, Capability, and Goal must have a wants link from a Role.',
        acceptsText: true
    },
    {
        id: ModelTypes.TASK_ENTITY,
        label: 'Task',
        description:
            'An action or activity that a role wants or that the system supports. ' +
            'Use for a concrete step or piece of work, rather than a system ability (Capability) or an outcome (Goal). ' +
            'Can be WHAT or WHY; supply args.dimension as WHAT or WHY.',
        acceptsText: true
    },
    {
        id: ModelTypes.CAPABILITY,
        label: 'Capability',
        description:
            'A system function or ability that enables work or provides a service. ' +
            'Use for what the system can do, rather than an individual action (Task) or a desired outcome (Goal). ' +
            'Always WHAT; not a Sustainability Capability.',
        acceptsText: true
    },
    {
        id: ModelTypes.HARD_GOAL,
        label: 'Hard Goal',
        description:
            'A desired non-sustainability outcome with a clear, verifiable success condition. ' +
            'Use Hard Sustainability Goal instead for a specific, measurable environmental condition. ' +
            'Can be WHAT or WHY; supply args.dimension as WHAT or WHY.',
        acceptsText: true
    },
    {
        id: ModelTypes.SOFT_GOAL,
        label: 'Soft Goal',
        description:
            'A desired non-sustainability outcome expressed qualitatively, ' +
            'where achievement depends on judgment rather than a precise metric. ' +
            'Use Soft Sustainability Goal for a qualitative environmental aspiration. ' +
            'Can be WHAT or WHY; set args.dimension accordingly.',
        acceptsText: true
    },
    {
        id: ModelTypes.HARD_SUSTAINABILITY_GOAL,
        label: 'Hard Sustainability Goal',
        description:
            'A specific, measurable environmental condition or state with quantifiable success criteria ' +
            '(for example, reduce carbon emissions by 15% annually). ' +
            'Choose this over Hard Goal for measurable environmental outcomes. ' +
            'Can be WHAT or WHY; supply args.dimension as WHAT or WHY. ' +
            'May integrate 0..n Sustainability Capabilities; each Sustainability Capability must be ' +
            'integrated by exactly one Hard Sustainability Goal. ' +
            'May support UN SDG targets.',
        acceptsText: true
    },
    {
        id: ModelTypes.SOFT_SUSTAINABILITY_GOAL,
        label: 'Soft Sustainability Goal',
        description:
            'A desirable environmental condition or state without precise metrics, whose achievement is judged qualitatively ' +
            '(for example, healthier ecosystems). ' +
            'Choose this over Soft Goal for environmental aspirations. ' +
            'Can be WHAT or WHY; supply args.dimension as WHAT or WHY. ' +
            'May contribute to itself or another soft sustainability goal.',
        acceptsText: true
    },
    {
        id: ModelTypes.UN_SDG,
        label: 'UN Sustainable Development Goal',
        description:
            'One of the 17 official United Nations Sustainable Development Goals. ' +
            'Add when the story meaningfully aligns to the goal, including when alignment is implied by context. ' +
            'It contains the specific UN SDG targets used to assess alignment.'
    },
    {
        id: ModelTypes.UN_SDG_TARGET,
        label: 'UN Sustainable Development Goal Target',
        description:
            'A specific official target belonging to a UN Sustainable Development Goal. ' +
            'Infer and add a specific target when the context supports it; ' +
            'use it to identify the intended sustainability outcome. ' +
            'Set args.level to Strong (direct measurable impact), Moderate (indirect benefit), or Indirect (peripheral support).'
    },
    {
        id: ModelTypes.SUSTAINABILITY_CAPABILITY,
        label: 'Sustainability Capability',
        description:
            'A concrete additional system function that refines a sustainability goal ' +
            'to address an SDG target or close an identified alignment gap ' +
            '(for example, monitoring and reporting renewable-energy adoption). ' +
            'It is distinct from, and does not replace, a regular Capability.'
    }
];

@injectable()
export class MetamodelElementTypesProvider implements ElementTypesProvider {
    get(): { nodeTypes: ElementTypeEntry[]; edgeTypes: ElementTypeEntry[] } {
        return {
            nodeTypes: NODE_TYPE_ENTRIES.map(entry => ({ ...entry })),
            edgeTypes: ModelTypes.METAMODEL_EDGES.map(edge => ({
                id: edge.id,
                label: edge.label,
                description: edge.description,
                sourceTypes: [...edge.sourceTypes],
                targetTypes: [...edge.targetTypes]
            }))
        };
    }
}

@injectable()
export class MetamodelLabelProvider implements McpLabelProvider {
    getLabel(element: GModelElement): GLabel | undefined {
        return findLabel(element);
    }
}

function findLabel(element: GModelElement): GLabel | undefined {
    const preferredLabelType =
        element.type === ModelTypes.UN_SDG_TARGET
            ? ModelTypes.LABEL_SDG_LEVEL
            : ModelTypes.NAMED_NODE_TYPES.includes(element.type) || ModelTypes.METAMODEL_EDGE_TYPES.includes(element.type)
              ? ModelTypes.LABEL_METAMODEL
              : undefined;
    if (preferredLabelType) {
        const preferredLabel = findLabelByType(element, preferredLabelType);
        if (preferredLabel) {
            return preferredLabel;
        }
    }
    for (const child of element.children) {
        if (child instanceof GLabel) {
            return child;
        }
        const label = findLabel(child);
        if (label) {
            return label;
        }
    }
    return undefined;
}

function findLabelByType(element: GModelElement, type: string): GLabel | undefined {
    for (const child of element.children) {
        if (child instanceof GLabel && child.type === type) {
            return child;
        }
        const label = findLabelByType(child, type);
        if (label) {
            return label;
        }
    }
    return undefined;
}

@injectable()
export class MetamodelModelSerializer extends MarkdownMcpModelSerializer {
    @inject(McpLabelProvider)
    protected labelProvider: McpLabelProvider;

    protected override prepareElement(element: GModelElement): Record<string, import('@eclipse-glsp/server-mcp/lib/common').SerializedElement[]> {
        const buckets = super.prepareElement(element);
        const row = buckets[element.type]?.find(candidate => candidate.id === element.id);
        if (row && element instanceof MetamodelNode && ModelTypes.NAMED_NODE_TYPES.includes(element.type)) {
            const name = this.labelProvider.getLabel(element)?.text;
            if (name) {
                row.name = name;
            }
        } else if (row && element.type === ModelTypes.UN_SDG_TARGET) {
            const label = this.labelProvider.getLabel(element)?.text;
            if (label) {
                row.label = label;
            }
        } else if (row && ModelTypes.METAMODEL_EDGE_TYPES.includes(element.type)) {
            row.relationship = element.type;
            const label = this.labelProvider.getLabel(element)?.text;
            if (label) {
                row.label = label;
            }
        }
        return buckets;
    }
}
