import {
	ILoadOptionsFunctions,
	INodeListSearchResult,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

import {
	applicationFields,
	applicationOperations,
} from './descriptions/ApplicationDescription';

import {
	serverFields,
	serverOperations,
} from './descriptions/ServerDescription';

import {
	projectFields,
	projectOperations,
} from './descriptions/ProjectDescription';

import {
	deploymentFields,
	deploymentOperations,
} from './descriptions/DeploymentDescription';

import {
	serviceFields,
	serviceOperations,
} from './descriptions/ServiceDescription';

import {
	databaseFields,
	databaseOperations,
} from './descriptions/DatabaseDescription';

import {
	teamFields,
	teamOperations,
} from './descriptions/TeamDescription';

export class Coolify implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Coolify',
		name: 'coolify',
		icon: 'file:coolify.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with Coolify to manage applications, services, databases, servers, deployments and more.',
		defaults: {
			name: 'Coolify',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'coolifyApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{$credentials.baseUrl.replace(/\\/+$/, "")}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			// ── Resource selector ──────────────────────────────────────
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Application',
						value: 'application',
						description: 'Manage web applications',
					},
					{
						name: 'Database',
						value: 'database',
						description: 'Manage databases',
					},
					{
						name: 'Deployment',
						value: 'deployment',
						description: 'Manage and track deployments',
					},
					{
						name: 'Project',
						value: 'project',
						description: 'Manage projects',
					},
					{
						name: 'Server',
						value: 'server',
						description: 'Manage connected servers',
					},
					{
						name: 'Service',
						value: 'service',
						description: 'Manage one-click services (e.g. Plausible, Umami, etc.)',
					},
					{
						name: 'Team',
						value: 'team',
						description: 'Manage teams and their members',
					},
				],
				default: 'application',
			},

			// ── Operations & Fields per resource ───────────────────────
			...applicationOperations,
			...applicationFields,

			...serverOperations,
			...serverFields,

			...projectOperations,
			...projectFields,

			...deploymentOperations,
			...deploymentFields,

			...serviceOperations,
			...serviceFields,

			...databaseOperations,
			...databaseFields,

			...teamOperations,
			...teamFields,
		],
	};

	methods = {
		listSearch: {
			async getProjects(this: ILoadOptionsFunctions): Promise<INodeListSearchResult> {
				const credentials = await this.getCredentials('coolifyApi');
				const baseUrl = (credentials.baseUrl as string).replace(/\/+$/, '').replace(/\/api\/v1$/, '');
				const response = await this.helpers.httpRequest({
					method: 'GET',
					url: `${baseUrl}/api/v1/projects`,
					headers: {
						Authorization: `Bearer ${credentials.apiToken}`,
					},
					json: true,
				});

				const projects = Array.isArray(response) ? response : (response?.data ?? []);
				return {
					results: projects.map((project: any) => ({
						name: project.name || project.uuid,
						value: project.uuid,
					})),
				};
			},
			async getServers(this: ILoadOptionsFunctions): Promise<INodeListSearchResult> {
				const credentials = await this.getCredentials('coolifyApi');
				const baseUrl = (credentials.baseUrl as string).replace(/\/+$/, '').replace(/\/api\/v1$/, '');
				const response = await this.helpers.httpRequest({
					method: 'GET',
					url: `${baseUrl}/api/v1/servers`,
					headers: {
						Authorization: `Bearer ${credentials.apiToken}`,
					},
					json: true,
				});

				const servers = Array.isArray(response) ? response : (response?.data ?? []);
				return {
					results: servers.map((server: any) => ({
						name: server.name || server.uuid,
						value: server.uuid,
					})),
				};
			},
			async getPrivateKeys(this: ILoadOptionsFunctions): Promise<INodeListSearchResult> {
				const credentials = await this.getCredentials('coolifyApi');
				const baseUrl = getBaseUrl(credentials);
				const response = await this.helpers.httpRequest({
					method: 'GET',
					url: `${baseUrl}/api/v1/security/keys`,
					headers: {
						Authorization: `Bearer ${credentials.apiToken}`,
					},
					json: true,
				});

				const keys = Array.isArray(response) ? response : (response?.data ?? []);
				return {
					results: keys.map((key: any) => ({
						name: key.name || key.uuid,
						value: key.uuid,
					})),
				};
			},
			async getDatabases(this: ILoadOptionsFunctions): Promise<INodeListSearchResult> {
				const envMap = await getProjectEnvMap.call(this);
				const credentials = await this.getCredentials('coolifyApi');
				const baseUrl = getBaseUrl(credentials);

				const response = await this.helpers.httpRequest({
					method: 'GET',
					url: `${baseUrl}/api/v1/databases`,
					headers: {
						Authorization: `Bearer ${credentials.apiToken}`,
					},
					json: true,
				});

				const databases = Array.isArray(response) ? response : (response?.data ?? []);
				return {
					results: databases.map((database: any) => {
						const projectName = envMap[database.environment_id] || envMap[database.environment_uuid] || envMap[database.project_uuid] || 'No Project';
						return {
							name: `[${projectName}] ${database.name || database.uuid}`,
							value: database.uuid,
						};
					}),
				};
			},
			async getApplications(this: ILoadOptionsFunctions): Promise<INodeListSearchResult> {
				const envMap = await getProjectEnvMap.call(this);
				const credentials = await this.getCredentials('coolifyApi');
				const baseUrl = getBaseUrl(credentials);

				const response = await this.helpers.httpRequest({
					method: 'GET',
					url: `${baseUrl}/api/v1/applications`,
					headers: {
						Authorization: `Bearer ${credentials.apiToken}`,
					},
					json: true,
				});

				const applications = Array.isArray(response) ? response : (response?.data ?? []);
				return {
					results: applications.map((application: any) => {
						const projectName = envMap[application.environment_id] || envMap[application.environment_uuid] || envMap[application.project_uuid] || 'No Project';
						return {
							name: `[${projectName}] ${application.name || application.uuid}`,
							value: application.uuid,
						};
					}),
				};
			},
			async getServices(this: ILoadOptionsFunctions): Promise<INodeListSearchResult> {
				const envMap = await getProjectEnvMap.call(this);
				const credentials = await this.getCredentials('coolifyApi');
				const baseUrl = getBaseUrl(credentials);

				const response = await this.helpers.httpRequest({
					method: 'GET',
					url: `${baseUrl}/api/v1/services`,
					headers: {
						Authorization: `Bearer ${credentials.apiToken}`,
					},
					json: true,
				});

				const services = Array.isArray(response) ? response : (response?.data ?? []);
				return {
					results: services.map((service: any) => {
						const projectName = envMap[service.environment_id] || envMap[service.environment_uuid] || envMap[service.project_uuid] || 'No Project';
						return {
							name: `[${projectName}] ${service.name || service.uuid}`,
							value: service.uuid,
						};
					}),
				};
			},
			async getTeams(this: ILoadOptionsFunctions): Promise<INodeListSearchResult> {
				const credentials = await this.getCredentials('coolifyApi');
				const baseUrl = getBaseUrl(credentials);
				const response = await this.helpers.httpRequest({
					method: 'GET',
					url: `${baseUrl}/api/v1/teams`,
					headers: {
						Authorization: `Bearer ${credentials.apiToken}`,
					},
					json: true,
				});

				const teams = Array.isArray(response) ? response : (response?.data ?? []);
				return {
					results: teams.map((team: any) => {
						const teamId = team.id !== undefined && team.id !== null ? String(team.id) : String(team.uuid || team.name || Math.random());
						return {
							name: team.name || teamId || 'Team',
							value: teamId,
						};
					}),
				};
			},
			async getDeployments(this: ILoadOptionsFunctions): Promise<INodeListSearchResult> {
				const credentials = await this.getCredentials('coolifyApi');
				const baseUrl = getBaseUrl(credentials);
				const response = await this.helpers.httpRequest({
					method: 'GET',
					url: `${baseUrl}/api/v1/deployments`,
					headers: {
						Authorization: `Bearer ${credentials.apiToken}`,
					},
					json: true,
				});

				const deployments = Array.isArray(response) ? response : (response?.data ?? []);
				return {
					results: deployments.map((deployment: any) => ({
						name: `${deployment.application_name || 'App'} - ${deployment.status || 'unknown'} (${(deployment.uuid || '').substring(0, 8)})`,
						value: deployment.uuid,
					})),
				};
			},
		},
	};
}

function getBaseUrl(credentials: any): string {
	return (credentials.baseUrl as string).replace(/\/+$/, '').replace(/\/api\/v1$/, '');
}

async function getProjectEnvMap(this: ILoadOptionsFunctions): Promise<{ [key: string]: string }> {
	const credentials = await this.getCredentials('coolifyApi');
	const baseUrl = getBaseUrl(credentials);

	const response = await this.helpers.httpRequest({
		method: 'GET',
		url: `${baseUrl}/api/v1/projects`,
		headers: { Authorization: `Bearer ${credentials.apiToken}` },
		json: true,
	});

	const projects = Array.isArray(response) ? response : (response?.data ?? []);

	const envMap: { [key: string]: string } = {};

	// Fetch environments for each project in parallel
	await Promise.all(
		projects.map(async (project: any) => {
			if (project.uuid) {
				envMap[project.uuid] = project.name;
				try {
					const envs = await this.helpers.httpRequest({
						method: 'GET',
						url: `${baseUrl}/api/v1/projects/${project.uuid}/environments`,
						headers: {
							Authorization: `Bearer ${credentials.apiToken}`,
						},
						json: true,
					});

					const environmentList = Array.isArray(envs) ? envs : (envs?.data ?? []);
					environmentList.forEach((env: any) => {
						const label = `${project.name} > ${env.name}`;
						if (env.id !== undefined && env.id !== null) {
							envMap[env.id] = label;
							envMap[String(env.id)] = label;
						}
						if (env.uuid) {
							envMap[env.uuid] = label;
						}
					});
				} catch (error) {
					// Silently fail for a single project's environments
				}
			}
		}),
	);

	return envMap;
}
