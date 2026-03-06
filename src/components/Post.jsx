import React from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Card, Badge, Button } from 'react-bootstrap'

function Post({ posts }) {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)

  if (!post) {
    return <Navigate to="/" />
  }

  return (
    <div>
      <Button as={Link} to="/" variant="outline-secondary" size="sm" className="mb-3">
        ← Back to Posts
      </Button>
      
      <Card>
        <Card.Body>
          <Card.Subtitle className="mb-3">
            <Badge bg="secondary">{post.date}</Badge>
          </Card.Subtitle>
          <div className="markdown-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Post
