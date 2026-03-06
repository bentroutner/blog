import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { Container, Navbar, Nav } from 'react-bootstrap'
import PostList from './components/PostList.jsx'
import Post from './components/Post.jsx'
import About from './components/About.jsx'

function App() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    // Import all markdown files from the posts directory
    const postFiles = import.meta.glob('/posts/*.md', { as: 'raw', eager: true })
    
    const loadedPosts = Object.entries(postFiles).map(([path, content]) => {
      const filename = path.split('/').pop()
      const slug = filename.replace('.md', '')
      const dateMatch = filename.match(/^(\d{4}-\d{2}-\d{2})/)
      const date = dateMatch ? dateMatch[1] : ''
      const titleMatch = content.match(/^#\s+(.+)$/m)
      const title = titleMatch ? titleMatch[1] : slug
      
      return {
        slug,
        title,
        date,
        content,
        filename
      }
    }).sort((a, b) => b.date.localeCompare(a.date))

    setPosts(loadedPosts)
  }, [])

  return (
    <Router>
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">Ben's Blog</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container>
        <Routes>
          <Route path="/" element={<PostList posts={posts} />} />
          <Route path="/post/:slug" element={<Post posts={posts} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Container>
    </Router>
  )
}

export default App
