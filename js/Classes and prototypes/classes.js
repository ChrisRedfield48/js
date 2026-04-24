class comment {
    constructor(text){
        this.text = text
        this.votesQty = 0
    }
    upvote() {
        this.votesQty += 1
    }
    static mergeComments(first, second) {
        return `${first}, ${second}`
    }
}
const firstComment = new Comment('Firs comment')
comment.mergeComments('First comment.', 'Second comment.')

// пример создания комментария и его экземпляров

