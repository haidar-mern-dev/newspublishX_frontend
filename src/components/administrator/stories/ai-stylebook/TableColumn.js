export const columns = [
  {
    label: 'Stylebook Title',
    key: 'title',
    type: 'text',
    render: (value) => value?.title || 'N/A',
  },
  {
    label: 'Content',
    key: 'content',
    type: 'text',
    render: (value) => value?.content || 'N/A',
  },
  {
    label: 'Final Prompt',
    key: 'prompt',
    type: 'text',
    render: (value) => value?.prompt,
  },
];

export const data = [
  {
    stylebook_title: 'Summer Collection',
    content: 'This is a sample content for the summer collection.',
    final_prompt: 'Create a summer-themed outfit',
  },
  {
    stylebook_title: 'Winter Wonderland',
    content: 'This is a sample content for the winter wonderland.',
    final_prompt: 'Design a winter-inspired outfit',
  },
  {
    stylebook_title: 'Spring Florals',
    content: 'This is a sample content for the spring florals.',
    final_prompt: 'Create a spring-inspired outfit with floral patterns',
  },
  {
    stylebook_title: 'Autumn Leaves',
    content: 'This is a sample content for the autumn leaves.',
    final_prompt: 'Design an autumn-themed outfit with leaf patterns',
  },
  {
    stylebook_title: 'Holiday Edition',
    content: 'This is a sample content for the holiday edition.',
    final_prompt: 'Create a holiday-themed outfit',
  },
  {
    stylebook_title: 'New Year\'s Eve',
    content: 'This is a sample content for the new year\'s eve.',
    final_prompt: 'Design a new year\'s eve-inspired outfit',
  },
];