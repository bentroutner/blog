import React from 'react'
import { Card } from 'react-bootstrap'

function About() {
  return (
    <div>
      <h2 className="mb-4">About</h2>
      <Card>
        <Card.Body>
          <Card.Text>
            This is Ben's blog — a place for thoughts on AI, research, and building things.
          </Card.Text>
          <Card.Text>
            Built with React, React-Bootstrap, and markdown.
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  )
}

export default About
