import { INodeProperties } from 'n8n-workflow';

export const projectOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['project'],
			},
		},
		options: [
			{
				name: 'Get All',
				value: 'getAll',
				action: 'Get all projects',
				description: 'List all projects',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/projects',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a project',
				description: 'Get a specific project by UUID',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/projects/{{$parameter.projectUuid}}',
					},
				},
			},
			{
				name: 'Create',
				value: 'create',
				action: 'Create a project',
				description: 'Create a new project',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v1/projects',
						body: {
							name: '={{$parameter.projectName}}',
							description: '={{$parameter.projectDescription}}',
						},
					},
				},
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a project',
				description: 'Update an existing project',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/api/v1/projects/{{$parameter.projectUuid}}',
						body: {
							name: '={{$parameter.projectName}}',
							description: '={{$parameter.projectDescription}}',
						},
					},
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a project',
				description: 'Delete a project by UUID',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/api/v1/projects/{{$parameter.projectUuid}}',
					},
				},
			},
			{
				name: 'Get Environment',
				value: 'getEnvironment',
				action: 'Get project environment',
				description: 'Get a specific environment within a project',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/projects/{{$parameter.projectUuid}}/{{$parameter.environmentName}}',
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const projectFields: INodeProperties[] = [
	{
		displayName: 'Project',
		name: 'projectUuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The project to interact with',
		displayOptions: {
			show: {
				resource: ['project'],
				operation: ['get', 'update', 'delete', 'getEnvironment'],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select a project...',
				typeOptions: {
					searchListMethod: 'getProjects',
				},
			},
			{
				displayName: 'ID',
				name: 'id',
				type: 'string',
				placeholder: 'Paste project UUID...',
			},
		],
	},
	{
		displayName: 'Project Name',
		name: 'projectName',
		type: 'string',
		required: true,
		default: '',
		description: 'The name of the project',
		displayOptions: {
			show: {
				resource: ['project'],
				operation: ['create', 'update'],
			},
		},
	},
	{
		displayName: 'Description',
		name: 'projectDescription',
		type: 'string',
		default: '',
		description: 'A short description for the project',
		displayOptions: {
			show: {
				resource: ['project'],
				operation: ['create', 'update'],
			},
		},
	},
	{
		displayName: 'Environment Name',
		name: 'environmentName',
		type: 'string',
		required: true,
		default: 'production',
		description: 'The name of the environment (e.g. production, staging)',
		displayOptions: {
			show: {
				resource: ['project'],
				operation: ['getEnvironment'],
			},
		},
	},
];
