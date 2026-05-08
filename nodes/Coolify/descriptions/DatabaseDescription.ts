import { INodeProperties } from 'n8n-workflow';

export const databaseOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['database'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a database',
				description: 'Create a new database (PostgreSQL, Redis, MySQL, etc.)',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/v1/databases/{{$parameter.databaseType}}',
					},
					send: {
						type: 'body',
						property: 'body',
					},
				},
			},
			{
				name: 'Get All',
				value: 'getAll',
				action: 'Get all databases',
				description: 'List all databases',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/databases',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a database',
				description: 'Get a specific database by UUID',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/databases/{{$parameter.databaseUuid}}',
					},
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a database',
				description: 'Delete a database by UUID',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/api/v1/databases/{{$parameter.databaseUuid}}',
					},
				},
			},
			{
				name: 'Start',
				value: 'start',
				action: 'Start a database',
				description: 'Start a database container',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/databases/{{$parameter.databaseUuid}}/start',
					},
				},
			},
			{
				name: 'Stop',
				value: 'stop',
				action: 'Stop a database',
				description: 'Stop a database container',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/databases/{{$parameter.databaseUuid}}/stop',
					},
				},
			},
			{
				name: 'Restart',
				value: 'restart',
				action: 'Restart a database',
				description: 'Restart a database container',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/databases/{{$parameter.databaseUuid}}/restart',
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const databaseFields: INodeProperties[] = [
	{
		displayName: 'Database',
		name: 'databaseUuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The database to interact with',
		displayOptions: {
			show: {
				resource: ['database'],
				operation: ['get', 'delete', 'start', 'stop', 'restart'],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select a database...',
				typeOptions: {
					searchListMethod: 'getDatabases',
				},
			},
			{
				displayName: 'ID',
				name: 'id',
				type: 'string',
				placeholder: 'Paste database UUID...',
			},
		],
	},
	{
		displayName: 'Database Type',
		name: 'databaseType',
		type: 'options',
		options: [
			{ name: 'PostgreSQL', value: 'postgresql' },
			{ name: 'Redis', value: 'redis' },
			{ name: 'MySQL', value: 'mysql' },
			{ name: 'MariaDB', value: 'mariadb' },
			{ name: 'MongoDB', value: 'mongodb' },
			{ name: 'ClickHouse', value: 'clickhouse' },
			{ name: 'Dragonfly', value: 'dragonfly' },
			{ name: 'KeyDB', value: 'keydb' },
		],
		default: 'postgresql',
		required: true,
		displayOptions: {
			show: {
				resource: ['database'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Server',
		name: 'server_uuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The server where the database will be created',
		displayOptions: {
			show: {
				resource: ['database'],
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
				placeholder: 'Paste server UUID...',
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
		description: 'The project where the database will be created',
		displayOptions: {
			show: {
				resource: ['database'],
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
				placeholder: 'Paste project UUID...',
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
				resource: ['database'],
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
		description: 'Name of the database',
		displayOptions: {
			show: {
				resource: ['database'],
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
		description: 'Whether to start the database immediately after creation',
		displayOptions: {
			show: {
				resource: ['database'],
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
				resource: ['database'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				default: '',
				description: 'Description of the database',
				routing: {
					send: {
						type: 'body',
						property: 'description',
					},
				},
			},
			{
				displayName: 'Docker Image',
				name: 'image',
				type: 'string',
				default: '',
				description: 'Docker Image of the database',
				routing: {
					send: {
						type: 'body',
						property: 'image',
					},
				},
			},
			{
				displayName: 'Is Public',
				name: 'is_public',
				type: 'boolean',
				default: false,
				description: 'Whether the database should be accessible publicly',
				routing: {
					send: {
						type: 'body',
						property: 'is_public',
					},
				},
			},
			{
				displayName: 'Public Port',
				name: 'public_port',
				type: 'number',
				default: 5432,
				description: 'Public port of the database',
				routing: {
					send: {
						type: 'body',
						property: 'public_port',
					},
				},
			},
			{
				displayName: 'Environment UUID',
				name: 'environment_uuid',
				type: 'string',
				default: '',
				description: 'UUID of the environment. You need to provide at least one of environment_name or environment_uuid.',
				routing: {
					send: {
						type: 'body',
						property: 'environment_uuid',
					},
				},
			},
			// PostgreSQL Specific
			{
				displayName: 'Postgres User',
				name: 'postgres_user',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['postgresql'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'postgres_user',
					},
				},
			},
			{
				displayName: 'Postgres Password',
				name: 'postgres_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['postgresql'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'postgres_password',
					},
				},
			},
			{
				displayName: 'Postgres Database',
				name: 'postgres_db',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['postgresql'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'postgres_db',
					},
				},
			},
			// Redis Specific
			{
				displayName: 'Redis Password',
				name: 'redis_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['redis'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'redis_password',
					},
				},
			},
			// MySQL Specific
			{
				displayName: 'MySQL User',
				name: 'mysql_user',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mysql'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mysql_user',
					},
				},
			},
			{
				displayName: 'MySQL Password',
				name: 'mysql_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mysql'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mysql_password',
					},
				},
			},
			{
				displayName: 'MySQL Root Password',
				name: 'mysql_root_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mysql'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mysql_root_password',
					},
				},
			},
			{
				displayName: 'MySQL Database',
				name: 'mysql_database',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mysql'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mysql_database',
					},
				},
			},
			// MariaDB Specific
			{
				displayName: 'MariaDB User',
				name: 'mariadb_user',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mariadb'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mariadb_user',
					},
				},
			},
			{
				displayName: 'MariaDB Password',
				name: 'mariadb_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mariadb'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mariadb_password',
					},
				},
			},
			{
				displayName: 'MariaDB Root Password',
				name: 'mariadb_root_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mariadb'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mariadb_root_password',
					},
				},
			},
			{
				displayName: 'MariaDB Database',
				name: 'mariadb_database',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mariadb'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mariadb_database',
					},
				},
			},
			// MongoDB Specific
			{
				displayName: 'MongoDB User',
				name: 'mongodb_user',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mongodb'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mongodb_user',
					},
				},
			},
			{
				displayName: 'MongoDB Password',
				name: 'mongodb_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['mongodb'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'mongodb_password',
					},
				},
			},
			// ClickHouse Specific
			{
				displayName: 'ClickHouse Admin User',
				name: 'clickhouse_admin_user',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['clickhouse'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'clickhouse_admin_user',
					},
				},
			},
			{
				displayName: 'ClickHouse Admin Password',
				name: 'clickhouse_admin_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['clickhouse'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'clickhouse_admin_password',
					},
				},
			},
			// Dragonfly Specific
			{
				displayName: 'Dragonfly Password',
				name: 'dragonfly_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['dragonfly'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'dragonfly_password',
					},
				},
			},
			// KeyDB Specific
			{
				displayName: 'KeyDB Password',
				name: 'keydb_password',
				type: 'string',
				typeOptions: { password: true },
				default: '',
				displayOptions: {
					show: {
						'/databaseType': ['keydb'],
					},
				},
				routing: {
					send: {
						type: 'body',
						property: 'keydb_password',
					},
				},
			},
		],
	},
];
