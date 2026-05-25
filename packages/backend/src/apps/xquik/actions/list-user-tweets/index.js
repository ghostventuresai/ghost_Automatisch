import defineAction from '../../../../helpers/define-action.js';
import compactParams from '../../common/compact-params.js';

export default defineAction({
  name: 'List user tweets',
  key: 'listUserTweets',
  description: 'List recent tweets posted by an X user.',
  arguments: [
    {
      label: 'User ID or username',
      key: 'id',
      type: 'string',
      required: true,
      variables: true,
      description: 'X username without @, or numeric user ID.',
    },
    {
      label: 'Cursor',
      key: 'cursor',
      type: 'string',
      required: false,
      variables: true,
      description: 'Pagination cursor from a previous response.',
    },
    {
      label: 'Include replies',
      key: 'includeReplies',
      type: 'dropdown',
      required: false,
      description: 'Include reply tweets.',
      value: 'false',
      options: [
        {
          label: 'No',
          value: 'false',
        },
        {
          label: 'Yes',
          value: 'true',
        },
      ],
    },
  ],

  async run($) {
    const params = compactParams({
      cursor: $.step.parameters.cursor,
      includeReplies: $.step.parameters.includeReplies,
    });

    const { data } = await $.http.get(
      `/x/users/${$.step.parameters.id}/tweets`,
      { params }
    );

    $.setActionItem({
      raw: data,
    });
  },
});
