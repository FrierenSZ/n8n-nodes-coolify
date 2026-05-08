import { INodeProperties } from 'n8n-workflow';

export const serverOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['server'],
			},
		},
		options: [
			{
				name: 'Get All',
				value: 'getAll',
				action: 'Get all servers',
				description: 'List all servers',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/servers',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a server',
				description: 'Get a specific server by UUID',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/servers/{{$parameter.serverUuid}}',
					},
				},
			},
			{
				name: 'Create',
				value: 'create',
				action: 'Create a server',
				description: 'Create a new server',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v1/servers',
						body: {
							name: '={{$parameter.name}}',
							description: '={{$parameter.description}}',
							ip: '={{$parameter.ip}}',
							port: '={{$parameter.port}}',
							user: '={{$parameter.user}}',
							private_key_uuid: '={{$parameter.privateKeyUuid}}',
							is_build_server: '={{$parameter.isBuildServer}}',
							instant_validate: '={{$parameter.instantValidate}}',
							proxy_type: '={{$parameter.proxyType}}',
						},
					},
				},
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a server',
				description: 'Update an existing server',
				routing: {
					request: {
						method: 'PATCH',
						url: '=/api/v1/servers/{{$parameter.serverUuid}}',
						body: {
							name: '={{$parameter.name}}',
							description: '={{$parameter.description}}',
							ip: '={{$parameter.ip}}',
							port: '={{$parameter.port}}',
							user: '={{$parameter.user}}',
							private_key_uuid: '={{$parameter.privateKeyUuid}}',
							is_build_server: '={{$parameter.isBuildServer}}',
							instant_validate: '={{$parameter.instantValidate}}',
							proxy_type: '={{$parameter.proxyType}}',
							concurrent_builds: '={{$parameter.concurrentBuilds}}',
							dynamic_timeout: '={{$parameter.dynamicTimeout}}',
							deployment_queue_limit: '={{$parameter.deploymentQueueLimit}}',
							server_disk_usage_notification_threshold: '={{$parameter.serverDiskUsageNotificationThreshold}}',
							server_disk_usage_check_frequency: '={{$parameter.serverDiskUsageCheckFrequency}}',
						},
					},
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a server',
				description: 'Delete a specific server by UUID',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/api/v1/servers/{{$parameter.serverUuid}}',
					},
				},
			},
			{
				name: 'Validate',
				value: 'validate',
				action: 'Validate server connection',
				description: 'Validate the connection to a server',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/servers/{{$parameter.serverUuid}}/validate',
					},
				},
			},
			{
				name: 'Get Resources',
				value: 'getResources',
				action: 'Get server resources',
				description: 'List all resources (apps, services, databases) on a server',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/servers/{{$parameter.serverUuid}}/resources',
					},
				},
			},
			{
				name: 'Get Domains',
				value: 'getDomains',
				action: 'Get server domains',
				description: 'List all domains configured on a server',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/servers/{{$parameter.serverUuid}}/domains',
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const serverFields: INodeProperties[] = [
	{
		displayName: 'Server',
		name: 'serverUuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The server to interact with',
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['get', 'update', 'delete', 'validate', 'getResources', 'getDomains'],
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
				placeholder: 'Paste server UUID...',
			},
		],
	},
	// ── Create/Update Fields ────────────────────────────────────────────────
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		description: 'The name of the server',
	},
	{
		displayName: 'Description',
		name: 'description',
		type: 'string',
		default: '',
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		description: 'The description of the server',
	},
	{
		displayName: 'IP Address',
		name: 'ip',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		description: 'The IP address of the server',
	},
	{
		displayName: 'Port',
		name: 'port',
		type: 'number',
		default: 22,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		description: 'The SSH port of the server',
	},
	{
		displayName: 'User',
		name: 'user',
		type: 'string',
		default: 'root',
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		description: 'The SSH user of the server',
	},
	{
		displayName: 'Private Key',
		name: 'privateKeyUuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select a private key...',
				typeOptions: {
					searchListMethod: 'getPrivateKeys',
				},
			},
			{
				displayName: 'ID',
				name: 'id',
				type: 'string',
				placeholder: 'Paste private key UUID...',
			},
		],
		description: 'The private key to use for SSH connection',
	},
	{
		displayName: 'Is Build Server',
		name: 'isBuildServer',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		description: 'Whether this server is used for building applications',
	},
	{
		displayName: 'Instant Validate',
		name: 'instantValidate',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		description: 'Whether to validate the server immediately after creation/update',
	},
	{
		displayName: 'Proxy Type',
		name: 'proxyType',
		type: 'options',
		options: [
			{ name: 'Traefik', value: 'traefik' },
			{ name: 'Caddy', value: 'caddy' },
			{ name: 'None', value: 'none' },
		],
		default: 'traefik',
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['create', 'update'],
			},
		},
		description: 'The proxy type to use on the server',
	},
	// ── Update Specific Fields ──────────────────────────────────────────────
	{
		displayName: 'Concurrent Builds',
		name: 'concurrentBuilds',
		type: 'number',
		default: 2,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['update'],
			},
		},
		description: 'Number of concurrent builds allowed on this server',
	},
	{
		displayName: 'Dynamic Timeout (Seconds)',
		name: 'dynamicTimeout',
		type: 'number',
		default: 3600,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['update'],
			},
		},
		description: 'Deployment timeout in seconds',
	},
	{
		displayName: 'Deployment Queue Limit',
		name: 'deploymentQueueLimit',
		type: 'number',
		default: 100,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['update'],
			},
		},
		description: 'Maximum number of queued deployments',
	},
	{
		displayName: 'Disk Usage Threshold (%)',
		name: 'serverDiskUsageNotificationThreshold',
		type: 'number',
		default: 90,
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['update'],
			},
		},
		description: 'Server disk usage notification threshold (%)',
	},
	{
		displayName: 'Disk Check Frequency (Cron)',
		name: 'serverDiskUsageCheckFrequency',
		type: 'string',
		default: '0 0 * * *',
		displayOptions: {
			show: {
				resource: ['server'],
				operation: ['update'],
			},
		},
		description: 'Cron expression for disk usage check frequency',
	},

];
