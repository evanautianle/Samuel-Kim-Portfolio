import React from 'react'
import './index.scss'

const BeforeDashboard: React.FC = () => (
  <div className="before-dashboard">
    <h2>Manage your portfolio</h2>
    <p>Choose a collection below to update your website.</p>
    <ul className="before-dashboard__instructions">
      <li><a href="/admin/collections/site-settings">Site Settings</a>: update your introduction, images, interests, and contact details.</li>
      <li><a href="/admin/collections/projects">Projects</a>: add your work and mark published projects as featured to show them on the homepage.</li>
      <li><a href="/admin/collections/timeline">Timeline</a>: update your experience and education.</li>
      <li><a href="/admin/collections/media">Media</a>: manage images and documents.</li>
    </ul>
    <a href="/" target="_blank" rel="noopener noreferrer">View website</a>
  </div>
)

export default BeforeDashboard
