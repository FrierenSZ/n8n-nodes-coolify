import { INodeProperties } from 'n8n-workflow';

export const applicationOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['application'],
			},
		},
		options: [
			{
				name: 'Get All',
				value: 'getAll',
				action: 'Get all applications',
				description: 'List all applications',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/applications',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get an application',
				description: 'Get a specific application by UUID',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}',
					},
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete an application',
				description: 'Delete an application by UUID',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}',
					},
				},
			},
			{
				name: 'Start',
				value: 'start',
				action: 'Start an application',
				description: 'Start an application',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/start',
					},
				},
			},
			{
				name: 'Stop',
				value: 'stop',
				action: 'Stop an application',
				description: 'Stop an application',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/stop',
					},
				},
			},
			{
				name: 'Restart',
				value: 'restart',
				action: 'Restart an application',
				description: 'Restart an application',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/restart',
					},
				},
			},
			{
				name: 'Deploy',
				value: 'deploy',
				action: 'Deploy an application',
				description: 'Trigger a new deployment for an application',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/deploy',
						qs: {
							force: '={{$parameter.force}}',
						},
					},
				},
			},
			{
				name: 'Get Logs',
				value: 'getLogs',
				action: 'Get application logs',
				description: 'Retrieve logs of a running application',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/logs',
					},
				},
			},
			{
				name: 'Get Environment Variables',
				value: 'getEnvs',
				action: 'Get environment variables',
				description: 'List all environment variables of an application',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/envs',
					},
				},
			},
			{
				name: 'Create Environment Variable',
				value: 'createEnv',
				action: 'Create environment variable',
				description: 'Add a new environment variable to an application',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/envs',
						body: {
							key: '={{$parameter.envKey}}',
							value: '={{$parameter.envValue}}',
							is_preview: '={{$parameter.isPreview}}',
						},
					},
				},
			},
			{
				name: 'Update Environment Variable',
				value: 'updateEnv',
				action: 'Update environment variable',
				description: 'Update an existing environment variable',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/envs',
						body: {
							key: '={{$parameter.envKey}}',
							value: '={{$parameter.envValue}}',
							is_preview: '={{$parameter.isPreview}}',
						},
					},
				},
			},
			{
				name: 'Delete Environment Variable',
				value: 'deleteEnv',
				action: 'Delete environment variable',
				description: 'Remove an environment variable from an application',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/envs/{{$parameter.envUuid}}',
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const applicationFields: INodeProperties[] = [
	// --- UUID field (shared by most operations) ---
	{
		displayName: 'Application',
		name: 'applicationUuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The UUID of the application. Choose from the list, or set an expression for dynamic UUID.',
		displayOptions: {
			show: {
				resource: ['application'],
				operation: [
					'get',
					'delete',
					'start',
					'stop',
					'restart',
					'deploy',
					'getLogs',
					'getEnvs',
					'createEnv',
					'updateEnv',
					'deleteEnv',
				],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select an application...',
				typeOptions: {
					searchListMethod: 'getApplications',
				},
			},
			{
				displayName: 'ID',
				name: 'id',
				type: 'string',
				placeholder: 'Enter application UUID...',
			},
		],
	},
	// --- Deploy options ---
	{
		displayName: 'Force Rebuild',
		name: 'force',
		type: 'boolean',
		default: false,
		description: 'Whether to force a rebuild without using cache',
		displayOptions: {
			show: {
				resource: ['application'],
				operation: ['deploy'],
			},
		},
	},
	// --- Env variable fields ---
	{
		displayName: 'Key',
		name: 'envKey',
		type: 'string',
		required: true,
		default: '',
		description: 'The environment variable key (e.g. NODE_ENV)',
		displayOptions: {
			show: {
				resource: ['application'],
				operation: ['createEnv', 'updateEnv'],
			},
		},
	},
	{
		displayName: 'Value',
		name: 'envValue',
		type: 'string',
		required: true,
		default: '',
		typeOptions: {
			password: false,
		},
		description: 'The environment variable value',
		displayOptions: {
			show: {
				resource: ['application'],
				operation: ['createEnv', 'updateEnv'],
			},
		},
	},
	{
		displayName: 'Is Preview',
		name: 'isPreview',
		type: 'boolean',
		default: false,
		description: 'Whether this env var is for preview deployments only',
		displayOptions: {
			show: {
				resource: ['application'],
				operation: ['createEnv', 'updateEnv'],
			},
		},
	},
	{
		displayName: 'Environment Variable UUID',
		name: 'envUuid',
		type: 'string',
		required: true,
		default: '',
		description: 'The UUID of the environment variable to delete',
		displayOptions: {
			show: {
				resource: ['application'],
				operation: ['deleteEnv'],
			},
		},
	},
];
