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
/* eslint-disable @typescript-eslint/padding-line-between-statements */
export namespace ModelTypes {
    export const ROLE = 'Role';
    export const TASK_ENTITY = 'Task';
    export const CAPABILITY = 'Capability';
    export const HARD_GOAL = 'Hard_Goal';
    export const SOFT_GOAL = 'Soft_Goal';
    export const HARD_SUSTAINABILITY_GOAL = 'Hard_Sustainability_Goal';
    export const SOFT_SUSTAINABILITY_GOAL = 'Soft_Sustainability_Goal';
    export const UN_SDG = 'UNSustainable_Development_Goal';
    export const UN_SDG_TARGET = 'UNSustainable_Development_Goal_Target';
    export const SUSTAINABILITY_CAPABILITY = 'Sustainability_Capability';

    export const METAMODEL_NODE_TYPES = [
        ROLE,
        TASK_ENTITY,
        CAPABILITY,
        HARD_GOAL,
        SOFT_GOAL,
        HARD_SUSTAINABILITY_GOAL,
        SOFT_SUSTAINABILITY_GOAL,
        UN_SDG,
        UN_SDG_TARGET,
        SUSTAINABILITY_CAPABILITY
    ];
    export const NAMED_NODE_TYPES = [
        ROLE,
        TASK_ENTITY,
        CAPABILITY,
        HARD_GOAL,
        SOFT_GOAL,
        HARD_SUSTAINABILITY_GOAL,
        SOFT_SUSTAINABILITY_GOAL
    ];

    export const WANTS_TASK = 'wants_task';
    export const WANTS_CAPABILITY = 'wants_capability';
    export const WANTS_GOAL = 'wants_goal';
    export const SO_THAT_TASK = 'so_that_task';
    export const CONTRIBUTES_TO_GOAL = 'contributes_to_goal';
    export const SO_THAT_SOFT_GOAL = 'so_that_soft_goal';
    export const CONTRIBUTES_TO_SOFT_SUSTAINABILITY_GOAL = 'contributes_to_soft_sustainability_goal';
    export const SUPPORTS_TARGET = 'supports_target';
    export const INTEGRATES_DOMAIN_GOAL = 'integrates_domain_goal';
    export const INTEGRATES_CAPABILITY = 'integrates_capability';
    export const CONTAINS_TARGET = 'contains_target';

    export const METAMODEL_EDGE_TYPES = [
        WANTS_TASK,
        WANTS_CAPABILITY,
        WANTS_GOAL,
        SO_THAT_TASK,
        CONTRIBUTES_TO_GOAL,
        SO_THAT_SOFT_GOAL,
        CONTRIBUTES_TO_SOFT_SUSTAINABILITY_GOAL,
        SUPPORTS_TARGET,
        INTEGRATES_DOMAIN_GOAL,
        INTEGRATES_CAPABILITY,
        CONTAINS_TARGET
    ];

    export const LABEL_METAMODEL = 'label:metamodel';
    export const LABEL_METAMODEL_DISPLAY = 'label:metamodel-display';
    export const LABEL_METAMODEL_TYPE = 'label:metamodel-type';
    export const LABEL_SDG_LEVEL = 'label:sdg-level';

    export interface MetamodelEdgeDefinition {
        id: string;
        label: string;
        description: string;
        sourceTypes: string[];
        targetTypes: string[];
    }

    export const METAMODEL_EDGES: MetamodelEdgeDefinition[] = [
        {
            id: WANTS_TASK,
            label: 'Wants Task',
            description:
                'Use when a Role wants, needs, can, or would like a concrete Task (an action or activity). ' +
                'Direction: Role -> Task. Use wants_capability for a system ability and wants_goal for an intended outcome.',
            sourceTypes: [ROLE],
            targetTypes: [TASK_ENTITY]
        },
        {
            id: WANTS_CAPABILITY,
            label: 'Wants Capability',
            description:
                'Use when a Role wants, needs, can, or would like a Capability (a system function or ability), ' +
                'not a specific action or desired outcome. Direction: Role -> Capability.',
            sourceTypes: [ROLE],
            targetTypes: [CAPABILITY]
        },
        {
            id: WANTS_GOAL,
            label: 'Wants Goal',
            description:
                'Use when a Role wants, needs, can, or would like an intended outcome. Direction: Role -> Goal. ' +
                'The target may be a Hard/Soft Goal or Hard/Soft Sustainability Goal; use wants_task for an action ' +
                'and wants_capability for a system ability.',
            sourceTypes: [ROLE],
            targetTypes: [HARD_GOAL, SOFT_GOAL, HARD_SUSTAINABILITY_GOAL, SOFT_SUSTAINABILITY_GOAL]
        },
        {
            id: SO_THAT_TASK,
            label: 'So That Task',
            description:
                'Use for a purpose/dependency link ending at a Task: a Capability or Task is used so that a Task ' +
                'can be performed. Direction: Capability/Task -> Task. Task -> itself is allowed. ' +
                'For a Task or Capability contributing to an outcome, use contributes_to_goal instead.',
            sourceTypes: [CAPABILITY, TASK_ENTITY],
            targetTypes: [TASK_ENTITY]
        },
        {
            id: CONTRIBUTES_TO_GOAL,
            label: 'Contributes To Goal',
            description:
                'Use when a Task or regular Capability helps achieve an intended outcome. Direction: Task/Capability -> ' +
                'Hard Goal, Soft Goal, Hard Sustainability Goal, or Soft Sustainability Goal. This is the relation ' +
                'for task/capability-to-goal links; use contributes_to_soft_sustainability_goal only when the source ' +
                'is itself a Hard or Soft Sustainability Goal.',
            sourceTypes: [TASK_ENTITY, CAPABILITY],
            targetTypes: [HARD_GOAL, SOFT_GOAL, HARD_SUSTAINABILITY_GOAL, SOFT_SUSTAINABILITY_GOAL]
        },
        {
            id: SO_THAT_SOFT_GOAL,
            label: 'So That Soft Goal',
            description:
                'Use when achieving a non-sustainability Hard Goal helps achieve a non-sustainability Soft Goal. ' +
                'Direction: Hard Goal -> Soft Goal. Do not use for sustainability goals or for Task/Capability sources.',
            sourceTypes: [HARD_GOAL],
            targetTypes: [SOFT_GOAL]
        },
        {
            id: CONTRIBUTES_TO_SOFT_SUSTAINABILITY_GOAL,
            label: 'Contributes To Soft Sustainability Goal',
            description:
                'Use for an outcome-to-outcome contribution where the source is a Hard or Soft Sustainability Goal ' +
                'and the target is a Soft Sustainability Goal. Direction: Hard/Soft Sustainability Goal -> Soft ' +
                'Sustainability Goal. Self-links are allowed. For Task/Capability -> sustainability-goal links, ' +
                'use contributes_to_goal instead.',
            sourceTypes: [HARD_SUSTAINABILITY_GOAL, SOFT_SUSTAINABILITY_GOAL],
            targetTypes: [SOFT_SUSTAINABILITY_GOAL]
        },
        {
            id: SUPPORTS_TARGET,
            label: 'Supports Target',
            description:
                'Use when a Hard or Soft Sustainability Goal supports a specific UN Sustainable Development Goal ' +
                'Target. Direction: Sustainability Goal -> UN SDG Target. Connect the target to its UN SDG with ' +
                'contains_target; do not link a sustainability goal directly to the UN SDG node.',
            sourceTypes: [HARD_SUSTAINABILITY_GOAL, SOFT_SUSTAINABILITY_GOAL],
            targetTypes: [UN_SDG_TARGET]
        },
        {
            id: INTEGRATES_DOMAIN_GOAL,
            label: 'Integrates Domain Goal',
            description:
                'Use for the reverse-direction domain-goal association: a Sustainability Capability is associated ' +
                'with a Hard or Soft Sustainability Goal. Direction: Sustainability Capability -> Sustainability Goal. ' +
                'Do not confuse with integrates_capability, which goes from a Hard Sustainability Goal to a Sustainability Capability.',
            sourceTypes: [SUSTAINABILITY_CAPABILITY],
            targetTypes: [HARD_SUSTAINABILITY_GOAL, SOFT_SUSTAINABILITY_GOAL]
        },
        {
            id: INTEGRATES_CAPABILITY,
            label: 'Integrates Capability',
            description:
                'Use when a Hard Sustainability Goal includes a distinct Sustainability Capability that refines ' +
                'the goal. Direction: Hard Sustainability Goal -> Sustainability Capability. Each Sustainability ' +
                'Capability must have exactly one incoming integrates_capability edge; a Hard Sustainability Goal ' +
                'may integrate zero or more capabilities. This does not connect a goal to a regular Capability.',
            sourceTypes: [HARD_SUSTAINABILITY_GOAL],
            targetTypes: [SUSTAINABILITY_CAPABILITY]
        },
        {
            id: CONTAINS_TARGET,
            label: 'Contains Target',
            description:
                'Use to assign a UN Sustainable Development Goal Target to its parent UN Sustainable Development ' +
                'Goal. Direction: UN SDG -> its Target. This is structural containment, not a claim that a workflow ' +
                'goal supports the SDG; use supports_target from a sustainability goal to the Target.',
            sourceTypes: [UN_SDG],
            targetTypes: [UN_SDG_TARGET]
        }
    ];

    export const LABEL_HEADING = 'label:heading';
    export const LABEL_TEXT = 'label:text';
    export const COMP_HEADER = 'comp:header';
    export const LABEL_ICON = 'label:icon';
    export const WEIGHTED_EDGE = 'edge:weighted';
    export const ICON = 'icon';
    export const ACTIVITY_NODE = 'activityNode';
    export const DECISION_NODE = `${ACTIVITY_NODE}:decision`;
    export const MERGE_NODE = `${ACTIVITY_NODE}:merge`;
    export const FORK_NODE = `${ACTIVITY_NODE}:fork`;
    export const JOIN_NODE = `${ACTIVITY_NODE}:join`;
    export const TASK = 'task';
    export const MANUAL_TASK = `${TASK}:manual`;
    export const AUTOMATED_TASK = `${TASK}:automated`;
    export const CATEGORY = 'category';
    export const STRUCTURE = 'struct';

    export function toNodeType(type: string): string {
        switch (type) {
            case DECISION_NODE:
                return 'decisionNode';
            case MERGE_NODE:
                return 'mergeNode';
            case FORK_NODE:
                return 'forkNode';
            case JOIN_NODE:
                return 'joinNode';
            case MANUAL_TASK:
                return 'manual';
            case AUTOMATED_TASK:
                return 'automated';
            case CATEGORY:
                return 'category';
            default:
                return 'unknown';
        }
    }
}
