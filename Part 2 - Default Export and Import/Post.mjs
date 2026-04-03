export default class Post {
    constructor(title, content) {
        this.title = title;
        this.content = content;
    }

    publish() {
        console.log({
            title: this.title,
            content: this.content
        });
    }
}