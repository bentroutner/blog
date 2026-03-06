import React from 'react'
import { Link } from 'react-router-dom'
import { Card, ListGroup, Badge } from 'react-bootstrap'

function PostList({ posts }) {
  return (
    <div>
      <h2 className="mb-4">Recent Posts</h2>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <ListGroup>
          {posts.map(post => (
            <ListGroup.Item key={post.slug} className="mb-3 border-0 p-0">
              <Card>
                <Card.Body>
                  <Card.Title>
                    <Link to={`/post/${post.slug}`} className="text-decoration-none">
                      {post.title}
                    </Link>
                  </Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">
                    <Badge bg="secondary">{post.date}</Badge>
                  </Card.Subtitle>
                </Card.Body>
              </Card>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  )
}

export default PostList
