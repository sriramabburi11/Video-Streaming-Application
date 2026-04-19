import {useState} from 'react'
import CommentItem from '../CommentItem'
import './index.css'

const initialCommentsList = [
  {
    uniqueNo: 1,
    name: 'Rahul',
    commentText: 'The ending is so good!',
  },
  {
    uniqueNo: 2,
    name: 'Floyd Miles',
    commentText: 'The attention to detail in the animation is amazing!',
  },
  {
    uniqueNo: 3,
    name: 'Jacob',
    commentText: 'The storytelling is fantastic, simple yet impactful!',
  },
  {
    uniqueNo: 4,
    name: 'Devon Lane',
    commentText: 'The soundtrack perfectly complements the animation!',
  },
]

const Comments = () => {
  const [name, setName] = useState('')
  const [commentText, setCommentText] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [commentsList, setCommentsList] = useState(initialCommentsList)

  const onChangeName = event => setName(event.target.value)

  const onChangeCommentText = event => setCommentText(event.target.value)

  const onChangeSearchInput = event => setSearchInput(event.target.value)

  const onAddComment = event => {
    event.preventDefault()
    const newComment = {
      uniqueNo: commentsList.length + 1,
      name,
      commentText,
    }
    setCommentsList(prevCommentsList => [...prevCommentsList, newComment])
    setName('')
    setCommentText('')
  }

  const deleteComment = uniqueNo => {
    const filteredComments = commentsList.filter(
      each => each.uniqueNo !== uniqueNo,
    )
    setCommentsList(filteredComments)
  }

  const searchResults = commentsList.filter(eachComment =>
    eachComment.name.includes(searchInput),
  )

  return (
    <div className="comments-container">
      <div className="comments-header">
        <p className="comments-title">Comments</p>
        <input
          type="search"
          className="search-input"
          placeholder="Search comments..."
          value={searchInput}
          onChange={onChangeSearchInput}
        />
      </div>
      <form className="form" onSubmit={onAddComment}>
        <input
          type="text"
          className="name-input"
          placeholder="Your name"
          value={name}
          onChange={onChangeName}
        />
        <textarea
          className="comment-text-input"
          placeholder="Your comment"
          value={commentText}
          onChange={onChangeCommentText}
          rows="6"
        />
        <button type="submit" className="comment-button">
          Comment
        </button>
      </form>
      <ul className="comments-list">
        {searchResults.map(eachComment => (
          <CommentItem
            key={eachComment.uniqueNo}
            commentDetails={eachComment}
            deleteComment={deleteComment}
          />
        ))}
      </ul>
    </div>
  )
}

export default Comments