import { INodeProperties } from 'n8n-workflow';

export const deploymentOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['deployment'],
			},
		},
		options: [
			{
				name: 'Get All',
				value: 'getAll',
				action: 'Get all deployments',
				description: 'List all deployments across all applications',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/deployments',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a deployment',
				description: 'Get a specific deployment by UUID',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/deployments/{{$parameter.deploymentUuid}}',
					},
				},
			},
			{
				name: 'Get by Application',
				value: 'getByApplication',
				action: 'Get deployments by application',
				description: 'Get all deployments for a specific application',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/applications/{{$parameter.applicationUuid}}/deployments',
					},
				},
			},
			{
				name: 'Cancel',
				value: 'cancel',
				action: 'Cancel a deployment',
				description: 'Cancel an ongoing deployment',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/deployments/{{$parameter.deploymentUuid}}/cancel',
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const deploymentFields: INodeProperties[] = [
	{
		displayName: 'Deployment',
		name: 'deploymentUuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The UUID of the deployment',
		displayOptions: {
			show: {
				resource: ['deployment'],
				operation: ['get', 'cancel'],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select a deployment...',
				typeOptions: {
					searchListMethod: 'getDeployments',
				},
			},
			{
				displayName: 'ID',
				name: 'id',
				type: 'string',
				placeholder: 'Enter deployment UUID...',
			},
		],
	},
	{
		displayName: 'Application',
		name: 'applicationUuid',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The UUID of the application',
		displayOptions: {
			show: {
				resource: ['deployment'],
				operation: ['getByApplication'],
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
];
