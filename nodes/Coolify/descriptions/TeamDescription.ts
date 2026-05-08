import { INodeProperties } from 'n8n-workflow';

export const teamOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['team'],
			},
		},
		options: [
			{
				name: 'Get All',
				value: 'getAll',
				action: 'Get all teams',
				description: 'List all teams',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/teams',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a team',
				description: 'Get a specific team by ID',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/teams/{{$parameter.teamId}}',
					},
				},
			},
			{
				name: 'Get Current Team',
				value: 'getCurrent',
				action: 'Get current team',
				description: 'Get the team associated with the current API token',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/teams/current',
					},
				},
			},
			{
				name: 'Get Members',
				value: 'getMembers',
				action: 'Get team members',
				description: 'List all members of a team',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/v1/teams/{{$parameter.teamId}}/members',
					},
				},
			},
			{
				name: 'Get Current Team Members',
				value: 'getCurrentMembers',
				action: 'Get current team members',
				description: 'Get members of the team associated with the current API token',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/teams/current/members',
					},
				},
			},
		],
		default: 'getCurrent',
	},
];

export const teamFields: INodeProperties[] = [
	{
		displayName: 'Team',
		name: 'teamId',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		description: 'The ID of the team. Choose from the list, or set an expression for dynamic ID.',
		displayOptions: {
			show: {
				resource: ['team'],
				operation: ['get', 'getMembers'],
			},
		},
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Select a team...',
				typeOptions: {
					searchListMethod: 'getTeams',
				},
			},
			{
				displayName: 'ID',
				name: 'id',
				type: 'string',
				placeholder: 'Enter team ID...',
			},
		],
	},
];
