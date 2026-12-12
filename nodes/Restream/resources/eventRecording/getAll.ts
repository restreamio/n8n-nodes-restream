import type { INodeProperties } from 'n8n-workflow';

const showForRecordingLists = {
	operation: ['getAll', 'getTranscriptions'],
	resource: ['eventRecording'],
};

export const eventRecordingGetAllDescription: INodeProperties[] = [
	{
		displayName: 'Event ID',
		name: 'eventId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: showForRecordingLists,
		},
		description: 'The UUID of the event',
	},
];
