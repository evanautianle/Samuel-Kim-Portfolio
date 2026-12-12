import React from 'react'
import './index.scss'

const BeforeDashboard: React.FC = () => (
  <div className="before-dashboard">
    <h2>Manage your portfolio</h2>
    <p>Choose a collection below to update your website.</p>
    <ul className="before-dashboard__instructions">
      <li><a href="/admin/collections/site-settings">Home &amp; Introduction</a>: update your introduction, images, interests, and contact details.</li>
      <li>Add work to <a href="/admin/collections/short-films">Short Films</a> or <a href="/admin/collections/writing">Writing</a>. Select Published and Show on homepage to display it.</li>
      <li>Add images to <a href="/admin/collections/stills">Stills</a> to display them on the homepage.</li>
      <li><a href="/admin/collections/timeline">Experience</a>: update your work and education.</li>
      <li><a href="/admin/collections/media">Media</a>: manage images and documents.</li>
    </ul>
    <a href="/" target="_blank" rel="noopener noreferrer">View website</a>
  </div>
)

export default BeforeDashboard
