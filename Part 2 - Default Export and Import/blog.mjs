import Post from './Post.mjs';

let title = 'The beginning';
let content = 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ducimus, cum quo! Perspiciatis sunt harum necessitatibus, voluptatum repellat minima. Voluptatum quam incidunt ex porro aperiam eos ducimus quibusdam eum nostrum explicabo.';

const blog1 = new Post (title,content);

blog1.publish();