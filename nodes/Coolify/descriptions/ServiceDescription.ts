import { INodeProperties, IExecuteSingleFunctions, IHttpRequestOptions } from 'n8n-workflow';

export async function encodeBase64DockerCompose(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	if (requestOptions.body && typeof requestOptions.body === 'object' && 'docker_compose_raw' in requestOptions.body) {
		const rawCompose = requestOptions.body.docker_compose_raw as string;
		if (rawCompose) {
			requestOptions.body.docker_compose_raw = Buffer.from(rawCompose).toString('base64');
		}
	}
	return requestOptions;
}

export const serviceOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['service'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a service',
				description: 'Create a new service. Pass multiple input items to create several services at once. See templates: https://github.com/coollabsio/coolify/tree/main/templates/compose',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v1/services',
					},
					send: {
						type: 'body',
						property: 'body',
						preSend: [encodeBase64DockerCompose],
					},
				},
			},
			{
				name: 'Get All',
				value: 'getAll',
				action: 'Get all services',
				description: 'Get a list of all services',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/services',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a service',
				description: 'Get details of a specific service',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}',
					},
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a service',
				description: 'Delete a specific service',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}',
					},
				},
			},
			{
				name: 'Start',
				value: 'start',
				action: 'Start a service',
				description: 'Start a specific service',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}/start',
					},
				},
			},
			{
				name: 'Stop',
				value: 'stop',
				action: 'Stop a service',
				description: 'Stop a specific service',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}/stop',
					},
				},
			},
			{
				name: 'Restart',
				value: 'restart',
				action: 'Restart a service',
				description: 'Restart a specific service',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}/restart',
					},
				},
			},
			{
				name: 'Get Envs',
				value: 'getEnvs',
				action: 'Get environment variables',
				description: 'Get all environment variables for a specific service',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}/envs',
					},
				},
			},
			{
				name: 'Create Environment Variable',
				value: 'createEnv',
				action: 'Create environment variable',
				description: 'Add a new environment variable to a service',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}/envs',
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
				description: 'Update an existing environment variable for a service',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}/envs',
						body: {
							key: '={{$parameter.envKey}}',
							value: '={{$parameter.envValue}}',
							is_preview: '={{$parameter.isPreview}}',
						},
					},
				},
			},
			{
				name: 'Update Environment Variables (Bulk)',
				value: 'updateEnvsBulk',
				action: 'Update environment variables in bulk',
				description: 'Update multiple environment variables at once by providing a JSON array',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}/envs/bulk',
						body: {
							data: '={{JSON.parse($parameter.envsJson)}}',
						},
					},
				},
			},
			{
				name: 'Delete Environment Variable',
				value: 'deleteEnv',
				action: 'Delete environment variable',
				description: 'Remove an environment variable from a service',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/api/v1/services/{{$parameter.serviceUuid}}/envs/{{$parameter.envUuid}}',
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const serviceFields: INodeProperties[] = [
	{
		displayName: 'Service',
		name: 'serviceUuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The UUID of the service. Choose from the list, or set an expression for dynamic UUID.',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['get', 'delete', 'start', 'stop', 'restart', 'getEnvs', 'createEnv', 'updateEnv', 'updateEnvsBulk', 'deleteEnv'],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select a service...',
				typeOptions: {
					searchListMethod: 'getServices',
				},
			},
			{
				displayName: 'ID',
				name: 'id',
				type: 'string',
				placeholder: 'Enter service UUID...',
			},
		],
	},
	{
		displayName: 'Type',
		name: 'type',
		type: 'string',
		default: '',
		description: 'The one-click service type (e.g. n8n, supabase). Find all slugs here: https://github.com/coollabsio/coolify/tree/main/templates/compose',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['create'],
			},
		},
		routing: {
			send: {
				type: 'body',
				property: 'type',
			},
		},
	},
	{
		displayName: 'Server',
		name: 'server_uuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The UUID of the server. Choose from the list, or set an expression for dynamic UUID.',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['create'],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select a server...',
				typeOptions: {
					searchListMethod: 'getServers',
				},
			},
			{
				displayName: 'ID',
				name: 'id',
				type: 'string',
				placeholder: 'Enter server UUID...',
			},
		],
		routing: {
			send: {
				type: 'body',
				property: 'server_uuid',
				value: '={{$value}}',
			},
		},
	},
	{
		displayName: 'Project',
		name: 'project_uuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The UUID of the project. Choose from the list, or set an expression for dynamic UUID.',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['create'],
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
				placeholder: 'Enter project UUID...',
			},
		],
		routing: {
			send: {
				type: 'body',
				property: 'project_uuid',
				value: '={{$value}}',
			},
		},
	},
	{
		displayName: 'Environment Name',
		name: 'environment_name',
		type: 'string',
		required: true,
		default: 'production',
		description: 'The name of the environment',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['create'],
			},
		},
		routing: {
			send: {
				type: 'body',
				property: 'environment_name',
			},
		},
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		default: '',
		description: 'Name of the service',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['create'],
			},
		},
		routing: {
			send: {
				type: 'body',
				property: 'name',
			},
		},
	},
	{
		displayName: 'Instant Deploy',
		name: 'instant_deploy',
		type: 'boolean',
		default: true,
		description: 'Whether to start the service immediately after creation',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['create'],
			},
		},
		routing: {
			send: {
				type: 'body',
				property: 'instant_deploy',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				default: '',
				description: 'Description of the service',
				routing: {
					send: {
						type: 'body',
						property: 'description',
					},
				},
			},
			{
				displayName: 'Destination UUID',
				name: 'destination_uuid',
				type: 'string',
				default: '',
				description: 'Destination UUID. Required if server has multiple destinations.',
				routing: {
					send: {
						type: 'body',
						property: 'destination_uuid',
					},
				},
			},
			{
				displayName: 'Docker Compose Raw',
				name: 'docker_compose_raw',
				type: 'string',
				typeOptions: {
					rows: 5,
				},
				default: '',
				description: 'The base64 encoded Docker Compose content',
				routing: {
					send: {
						type: 'body',
						property: 'docker_compose_raw',
					},
				},
			},
		],
	},
	{
		displayName: 'Environment Variable UUID',
		name: 'envUuid',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['deleteEnv'],
			},
		},
		description: 'The UUID of the environment variable to delete',
	},
	{
		displayName: 'Key',
		name: 'envKey',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['createEnv', 'updateEnv'],
			},
		},
		description: 'The name (key) of the environment variable',
	},
	{
		displayName: 'Value',
		name: 'envValue',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['createEnv', 'updateEnv'],
			},
		},
		description: 'The value of the environment variable',
	},
	{
		displayName: 'Is Preview',
		name: 'isPreview',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['createEnv', 'updateEnv'],
			},
		},
		description: 'Whether this variable is for preview environments',
	},
	{
		displayName: 'Environment Variables JSON',
		name: 'envsJson',
		type: 'json',
		required: true,
		default: '[]',
		displayOptions: {
			show: {
				resource: ['service'],
				operation: ['updateEnvsBulk'],
			},
		},
		description: 'An array of environment variables in JSON format, e.g. [{"key": "MY_VAR", "value": "my-value", "is_preview": false}]',
	},
];
