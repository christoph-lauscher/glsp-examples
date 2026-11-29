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
import { AIChatContribution } from '@theia/ai-chat-ui/lib/browser/ai-chat-ui-contribution';
import { FrontendApplication, FrontendApplicationContribution } from '@theia/core/lib/browser';
import { open, OpenerService } from '@theia/core/lib/browser/opener-service';
import URI from '@theia/core/lib/common/uri';
import { inject, injectable } from '@theia/core/shared/inversify';
import { WorkspaceService } from '@theia/workspace/lib/browser/workspace-service';

@injectable()
export class WorkflowStartupContribution implements FrontendApplicationContribution {
    @inject(WorkspaceService)
    protected readonly workspaceService: WorkspaceService;

    @inject(OpenerService)
    protected readonly openerService: OpenerService;

    @inject(AIChatContribution)
    protected readonly chatContribution: AIChatContribution;

    async onDidInitializeLayout(_application: FrontendApplication): Promise<void> {
        await this.workspaceService.ready;
        const workspace = this.workspaceService.workspace;
        if (!workspace) {
            return;
        }

        try {
            const diagramUri = new URI(workspace.resource.toString()).resolve('empty.wf');
            await open(this.openerService, diagramUri);
        } catch (error) {
            console.error('Failed to open the default workflow diagram empty.wf.', error);
        }

        try {
            await this.chatContribution.openView({ activate: true });
        } catch (error) {
            console.error('Failed to open the AI chat view.', error);
        }
    }
}
