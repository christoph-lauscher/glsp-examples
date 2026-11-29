/********************************************************************************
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
 ********************************************************************************/
/** @jsx svg */
import {
    GEdge,
    Point,
    PolylineEdgeViewWithGapsOnIntersections,
    RenderingContext,
    angleOfPoint,
    getZoom,
    // Used by the JSX transform as the factory.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    svg,
    toDegrees
} from '@eclipse-glsp/client';
import { injectable } from 'inversify';
import { VNode } from 'snabbdom';

@injectable()
export class WorkflowEdgeView extends PolylineEdgeViewWithGapsOnIntersections {
    protected override renderAdditionals(edge: GEdge, segments: Point[], context: RenderingContext): VNode[] {
        if (getZoom(edge) < 0.5) {
            return [];
        }

        const additionals = super.renderAdditionals(edge, segments, context);
        const source = segments[segments.length - 2];
        const target = segments[segments.length - 1];
        const angle = toDegrees(angleOfPoint(Point.subtract(source, target)));
        additionals.push(
            <path
                class-sprotty-edge={true}
                class-arrow={true}
                d='M 1,0 L 10,-4 L 10,4 Z'
                transform={`rotate(${angle} ${target.x} ${target.y}) translate(${target.x} ${target.y})`}
            />
        );
        return additionals;
    }
}
