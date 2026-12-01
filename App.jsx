
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';

function Navbar() {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Branches', path: '/branches' },
    { name: 'Staff', path: '/staff' },
    { name: 'News', path: '/news' },
    { name: 'Events', path: '/events' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header style={styles.header}>
      <div style={styles.navContainer}>
        <Link to="/" style={styles.brand}>
          <div style={styles.logoBadge}>CESU</div>
          <div>
            <span style={styles.brandTitle}>CESU Organization</span>
            <span style={styles.brandSubtitle}>Excellence & Community Service</span>
          </div>
        </Link>

        <nav style={styles.navLinks}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                ...styles.navLink,
                ...(isActive ? styles.activeNavLink : {}),
              })}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function HomePage() {
  const stats = [
    { number: '12+', label: 'Regional Branches' },
    { number: '150+', label: 'Dedicated Professionals' },
    { number: '25,000+', label: 'Citizens Served' },
    { number: '15+ Yrs', label: 'Service Excellence' },
  ];

  const highlights = [
    {
      title: 'Regional Branches',
      description: 'Explore our network of regional offices serving communities with dedication and efficiency.',
      link: '/branches',
      action: 'View Branches →',
    },
    {
      title: 'Dedicated Staff',
      description: 'Meet the experienced leadership, engineers, and field specialists behind CESU.',
      link: '/staff',
      action: 'Meet Our Team →',
    },
    {
      title: 'Latest News & Events',
      description: 'Stay updated with official announcements, public notices, and upcoming programs.',
      link: '/news',
      action: 'Read Updates →',
    },
  ];

  return (
    <div>
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroTag}>OFFICIAL ORGANIZATION PORTAL</span>
          <h1 style={styles.heroTitle}>Welcome to CESU</h1>
          <p style={styles.heroText}>
            Empowering communities through reliable infrastructure, transparent governance,
            and sustainable development initiatives across all our regional branches.
          </p>
          <div style={styles.heroButtons}>
            <Link to="/about" style={styles.primaryBtn}>
              Learn About Us
            </Link>
            <Link to="/contact" style={styles.secondaryBtn}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section style={styles.statsWrapper}>
        <div style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} style={styles.statCard}>
              <div style={styles.statNumber}>{stat.number}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionHeading}>Explore CESU Services & Departments</h2>
        <div style={styles.cardGrid}>
          {highlights.map((item, idx) => (
            <div key={idx} style={styles.card}>
              <div>
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.cardDesc}>{item.description}</p>
              </div>
              <Link to={item.link} style={styles.cardLink}>
                {item.action}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AboutPage() {
  const coreValues = [
    {
      title: 'Transparency & Integrity',
      desc: 'Upholding the highest ethical standards and open accountability in every public initiative and service.',
    },
    {
      title: 'Community-First Approach',
      desc: 'Designing programs and infrastructure that directly improve daily life and long-term regional prosperity.',
    },
    {
      title: 'Operational Excellence',
      desc: 'Leveraging modern technology, skilled personnel, and strict quality benchmarks across all branches.',
    },
    {
      title: 'Sustainable Growth',
      desc: 'Balancing rapid development with environmental stewardship and responsible resource management.',
    },
  ];

  return (
    <div>
      <section style={styles.pageBanner}>
        <div style={styles.bannerInner}>
          <span style={styles.bannerTag}>WHO WE ARE</span>
          <h1 style={styles.bannerTitle}>About CESU Organization</h1>
          <p style={styles.bannerSubtitle}>
            Committed to institutional excellence, public trust, and regional development.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.twoColGrid}>
          <div style={styles.infoPanel}>
            <h2 style={styles.subHeading}>Our History & Mandate</h2>
            <p style={styles.bodyText}>
              Established with a clear mandate to strengthen regional service delivery and civic infrastructure,
              <strong> CESU</strong> has grown into a trusted organization connecting communities with essential
              operational support, technical expertise, and transparent administration.
            </p>
            <p style={styles.bodyText}>
              Through coordinated regional branches and dedicated field teams, we ensure timely execution
              of public projects, responsive citizen assistance, and continuous institutional innovation.
            </p>
          </div>

          <div style={styles.missionBox}>
            <div style={styles.mvItem}>
              <h3 style={styles.mvTitle}>Our Vision</h3>
              <p style={styles.mvText}>
                To be a benchmark organization recognized for excellence, innovation, and inclusive
                community empowerment across every region we serve.
              </p>
            </div>
            <hr style={styles.divider} />
            <div style={styles.mvItem}>
              <h3 style={styles.mvTitle}>Our Mission</h3>
              <p style={styles.mvText}>
                To deliver accessible, efficient, and accountable services through empowered staff,
                modern systems, and strong local partnerships.
              </p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '3.5rem' }}>
          <h2 style={styles.sectionHeading}>Our Core Values</h2>
          <div style={styles.cardGrid}>
            {coreValues.map((val, idx) => (
              <div key={idx} style={styles.card}>
                <div>
                  <span style={styles.valueBadge}>0{idx + 1}</span>
                  <h3 style={styles.cardTitle}>{val.title}</h3>
                  <p style={styles.cardDesc}>{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function BranchesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const branchesData = [
    {
      id: 1,
      name: 'Head Office & Central Branch',
      region: 'Central',
      manager: 'Mr. K. Rajendran',
      address: 'No. 42, Main Administrative Complex, City Center',
      phone: '+94 45 222 4100',
      email: 'central@cesu-org.lk',
      hours: 'Mon - Fri: 8:30 AM – 4:30 PM',
    },
    {
      id: 2,
      name: 'Ratnapura Regional Office',
      region: 'Sabaragamuwa',
      manager: 'Mrs. S. Perera',
      address: 'No. 18, Bandaranayake Mawatha, Ratnapura',
      phone: '+94 45 222 8890',
      email: 'ratnapura@cesu-org.lk',
      hours: 'Mon - Fri: 8:30 AM – 4:30 PM',
    },
    {
      id: 3,
      name: 'Kegalle Divisional Branch',
      region: 'Sabaragamuwa',
      manager: 'Mr. D. Wickramasinghe',
      address: 'No. 105, Kandy Road, Kegalle',
      phone: '+94 35 223 1140',
      email: 'kegalle@cesu-org.lk',
      hours: 'Mon - Fri: 8:30 AM – 4:30 PM',
    },
    {
      id: 4,
      name: 'Southern Regional Hub',
      region: 'Southern',
      manager: 'Mr. N. Jayawardena',
      address: 'No. 77, Wakwella Road, Galle',
      phone: '+94 91 224 5520',
      email: 'southern@cesu-org.lk',
      hours: 'Mon - Fri: 8:30 AM – 4:30 PM',
    },
    {
      id: 5,
      name: 'Northern Operations Center',
      region: 'Northern',
      manager: 'Mr. T. Sivakumar',
      address: 'No. 29, Hospital Road, Jaffna',
      phone: '+94 21 222 7730',
      email: 'northern@cesu-org.lk',
      hours: 'Mon - Fri: 8:30 AM – 4:30 PM',
    },
    {
      id: 6,
      name: 'Eastern Service Division',
      region: 'Eastern',
      manager: 'Mrs. F. Nazeer',
      address: 'No. 64, Trinco Road, Batticaloa',
      phone: '+94 65 222 3910',
      email: 'eastern@cesu-org.lk',
      hours: 'Mon - Fri: 8:30 AM – 4:30 PM',
    },
  ];

  const regions = ['All', 'Central', 'Sabaragamuwa', 'Southern', 'Northern', 'Eastern'];

  const filteredBranches = branchesData.filter((branch) => {
    const matchesRegion = selectedRegion === 'All' || branch.region === selectedRegion;
    const matchesSearch =
      branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.manager.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div>
      <section style={styles.pageBanner}>
        <div style={styles.bannerInner}>
          <span style={styles.bannerTag}>REGIONAL NETWORK</span>
          <h1 style={styles.bannerTitle}>Our Branches</h1>
          <p style={styles.bannerSubtitle}>
            Locate your nearest CESU regional office for direct assistance and inquiries.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.filterBar}>
          <input
            type="text"
            placeholder="Search by branch name, city, or manager..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
          <div style={styles.filterPills}>
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                style={{
                  ...styles.pillBtn,
                  ...(selectedRegion === region ? styles.activePillBtn : {}),
                }}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {filteredBranches.length === 0 ? (
          <div style={styles.placeholderBox}>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>No matching branches found</h3>
            <p style={{ color: '#64748b', margin: 0 }}>
              Try adjusting your search keywords or selecting "All" regions.
            </p>
          </div>
        ) : (
          <div style={styles.cardGrid}>
            {filteredBranches.map((branch) => (
              <div key={branch.id} style={styles.branchCard}>
                <div>
                  <span style={styles.regionBadge}>{branch.region} Province</span>
                  <h3 style={styles.cardTitle}>{branch.name}</h3>
                  <p style={styles.branchDetail}>
                    <strong>Branch Head:</strong> {branch.manager}
                  </p>
                  <p style={styles.branchDetail}>
                    <strong>Address:</strong> {branch.address}
                  </p>
                  <p style={styles.branchDetail}>
                    <strong>Phone:</strong> {branch.phone}
                  </p>
                  <p style={styles.branchDetail}>
                    <strong>Email:</strong> {branch.email}
                  </p>
                </div>
                <div style={styles.branchFooter}>
                  <span>🕒 {branch.hours}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function StaffPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  const staffData = [
    {
      id: 1,
      name: 'Eng. K. Rajendran',
      role: 'Executive Director & Head of Operations',
      department: 'Administration',
      branch: 'Head Office, Central',
      email: 'k.rajendran@cesu-org.lk',
      experience: '18+ Years',
    },
    {
      id: 2,
      name: 'Mrs. S. Perera',
      role: 'Regional Coordinator – Sabaragamuwa',
      department: 'Regional Operations',
      branch: 'Ratnapura Regional Office',
      email: 's.perera@cesu-org.lk',
      experience: '12+ Years',
    },
    {
      id: 3,
      name: 'Eng. M. Fernando',
      role: 'Senior Infrastructure & Systems Lead',
      department: 'Engineering',
      branch: 'Head Office, Central',
      email: 'm.fernando@cesu-org.lk',
      experience: '14+ Years',
    },
    {
      id: 4,
      name: 'Mr. D. Wickramasinghe',
      role: 'Divisional Service Manager',
      department: 'Regional Operations',
      branch: 'Kegalle Divisional Branch',
      email: 'd.wickramasinghe@cesu-org.lk',
      experience: '10+ Years',
    },
    {
      id: 5,
      name: 'Ms. R. Abeysekera',
      role: 'Community Outreach & Public Relations Officer',
      department: 'Community Services',
      branch: 'Southern Regional Hub',
      email: 'r.abeysekera@cesu-org.lk',
      experience: '8+ Years',
    },
    {
      id: 6,
      name: 'Mr. T. Sivakumar',
      role: 'Regional Technical Supervisor',
      department: 'Engineering',
      branch: 'Northern Operations Center',
      email: 't.sivakumar@cesu-org.lk',
      experience: '11+ Years',
    },
  ];

  const departments = ['All', 'Administration', 'Engineering', 'Regional Operations', 'Community Services'];

  const filteredStaff = staffData.filter((member) => {
    const matchesDept = selectedDept === 'All' || member.department === selectedDept;
    const matchesSearch =
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.branch.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div>
      <section style={styles.pageBanner}>
        <div style={styles.bannerInner}>
          <span style={styles.bannerTag}>PEOPLE & LEADERSHIP</span>
          <h1 style={styles.bannerTitle}>Our Dedicated Staff</h1>
          <p style={styles.bannerSubtitle}>
            Experienced professionals and regional leads driving CESU’s mission forward.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.filterBar}>
          <input
            type="text"
            placeholder="Search by staff name, designation, or branch..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
          <div style={styles.filterPills}>
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                style={{
                  ...styles.pillBtn,
                  ...(selectedDept === dept ? styles.activePillBtn : {}),
                }}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {filteredStaff.length === 0 ? (
          <div style={styles.placeholderBox}>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>No matching staff members found</h3>
            <p style={{ color: '#64748b', margin: 0 }}>
              Try clearing your search or choosing "All" departments.
            </p>
          </div>
        ) : (
          <div style={styles.cardGrid}>
            {filteredStaff.map((member) => (
              <div key={member.id} style={styles.card}>
                <div>
                  <span style={styles.regionBadge}>{member.department}</span>
                  <h3 style={styles.cardTitle}>{member.name}</h3>
                  <p style={styles.staffRole}>{member.role}</p>
                  <p style={styles.branchDetail}>
                    <strong>Branch:</strong> {member.branch}
                  </p>
                  <p style={styles.branchDetail}>
                    <strong>Email:</strong> {member.email}
                  </p>
                </div>
                <div style={styles.branchFooter}>
                  <span>Experience: {member.experience}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const newsItems = [
    {
      id: 1,
      title: 'CESU Expands Regional Citizen Service Desks Across Sabaragamuwa',
      category: 'Announcements',
      date: 'November 24, 2026',
      summary: 'New service counters have been introduced to speed up regional applications and documentation support.',
      details:
        'To reduce waiting times and provide closer support to local communities, CESU has upgraded regional helpdesks with digital tracking and dedicated service officers. Citizens can now receive faster status updates and direct guidance across all regional branches.',
    },
    {
      id: 2,
      title: 'Annual Infrastructure Modernization & Reliability Report Published',
      category: 'Reports',
      date: 'November 12, 2026',
      summary: 'Key milestones in operational efficiency, service uptime, and sustainable community programs.',
      details:
        'Our latest annual report highlights measurable improvements in regional response times, preventative maintenance schedules, and community-focused initiatives completed throughout the year.',
    },
    {
      id: 3,
      title: 'Public Awareness Initiative on Digital Service Access Launched',
      category: 'Community',
      date: 'October 29, 2026',
      summary: 'Free orientation sessions helping residents navigate online forms and branch appointments.',
      details:
        'CESU teams are hosting practical community sessions to assist senior citizens, students, and local business owners in accessing public services smoothly and securely.',
    },
  ];

  const categories = ['All', 'Announcements', 'Reports', 'Community'];

  const visibleNews =
    selectedCategory === 'All'
      ? newsItems
      : newsItems.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <section style={styles.pageBanner}>
        <div style={styles.bannerInner}>
          <span style={styles.bannerTag}>OFFICIAL UPDATES</span>
          <h1 style={styles.bannerTitle}>Latest News & Bulletins</h1>
          <p style={styles.bannerSubtitle}>
            Official notices, operational reports, and community updates from CESU.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.filterBar}>
          <span style={{ fontWeight: '600', color: '#334155' }}>Filter by Category:</span>
          <div style={styles.filterPills}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  ...styles.pillBtn,
                  ...(selectedCategory === cat ? styles.activePillBtn : {}),
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.cardGrid}>
          {visibleNews.map((article) => {
            const isExpanded = expandedId === article.id;
            return (
              <div key={article.id} style={styles.card}>
                <div>
                  <div style={styles.metaRow}>
                    <span style={styles.regionBadge}>{article.category}</span>
                    <span style={styles.dateText}>{article.date}</span>
                  </div>
                  <h3 style={styles.cardTitle}>{article.title}</h3>
                  <p style={styles.cardDesc}>
                    {isExpanded ? article.details : article.summary}
                  </p>
                </div>
                <button
                  onClick={() => setExpandedId(isExpanded ? null : article.id)}
                  style={styles.textActionBtn}
                >
                  {isExpanded ? 'Show Less ↑' : 'Read Full Update →'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function EventsPage() {
  const [registeredIds, setRegisteredIds] = useState([]);

  const eventsList = [
    {
      id: 1,
      title: 'Regional Community Service & Helpdesk Day',
      date: 'December 12, 2026',
      time: '9:00 AM – 2:00 PM',
      location: 'Ratnapura Regional Office',
      type: 'Community Outreach',
      description: 'On-site consultations, application guidance, and direct Q&A with CESU regional officers.',
    },
    {
      id: 2,
      title: 'Public Infrastructure & Sustainability Forum',
      date: 'December 19, 2026',
      time: '10:00 AM – 1:00 PM',
      location: 'Head Office Auditorium, Central',
      type: 'Seminar',
      description: 'An open forum discussing upcoming regional projects, environmental standards, and public feedback.',
    },
    {
      id: 3,
      title: 'Digital Citizen Portal Workshop',
      date: 'January 09, 2027',
      time: '1:30 PM – 4:00 PM',
      location: 'Southern Regional Hub, Galle',
      type: 'Workshop',
      description: 'Hands-on session guiding participants through digital service requests and branch scheduling.',
    },
  ];

  const toggleRegister = (id) => {
    setRegisteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <section style={styles.pageBanner}>
        <div style={styles.bannerInner}>
          <span style={styles.bannerTag}>CALENDAR & PROGRAMS</span>
          <h1 style={styles.bannerTitle}>Upcoming Events</h1>
          <p style={styles.bannerSubtitle}>
            Join workshops, public forums, and community outreach programs hosted by CESU.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.cardGrid}>
          {eventsList.map((ev) => {
            const isRegistered = registeredIds.includes(ev.id);
            return (
              <div key={ev.id} style={styles.card}>
                <div>
                  <span style={styles.regionBadge}>{ev.type}</span>
                  <h3 style={styles.cardTitle}>{ev.title}</h3>
                  <p style={styles.cardDesc}>{ev.description}</p>
                  <p style={styles.branchDetail}>
                    <strong>Date:</strong> {ev.date}
                  </p>
                  <p style={styles.branchDetail}>
                    <strong>Time:</strong> {ev.time}
                  </p>
                  <p style={styles.branchDetail}>
                    <strong>Venue:</strong> {ev.location}
                  </p>
                </div>
                <div style={{ marginTop: '1.25rem' }}>
                  <button
                    onClick={() => toggleRegister(ev.id)}
                    style={{
                      ...styles.eventBtn,
                      ...(isRegistered ? styles.registeredBtn : {}),
                    }}
                  >
                    {isRegistered ? '✓ Registration Confirmed (Cancel)' : 'Reserve a Spot'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    branch: 'Head Office & Central Branch',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section style={styles.pageBanner}>
        <div style={styles.bannerInner}>
          <span style={styles.bannerTag}>GET IN TOUCH</span>
          <h1 style={styles.bannerTitle}>Contact CESU</h1>
          <p style={styles.bannerSubtitle}>
            Reach out to our central secretariat or regional branches for official inquiries and support.
          </p>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.twoColGrid}>
          <div style={styles.infoPanel}>
            <h2 style={styles.subHeading}>Send an Official Inquiry</h2>

            {submitted ? (
              <div style={styles.successBox}>
                <h3 style={{ margin: '0 0 0.5rem 0', color: '#0f766e' }}>
                  ✓ Inquiry Submitted Successfully
                </h3>
                <p style={{ margin: '0 0 1rem 0', color: '#334155', lineHeight: '1.6' }}>
                  Thank you, <strong>{formData.fullName || 'Visitor'}</strong>. Your message regarding{' '}
                  <strong>{formData.subject || 'your request'}</strong> has been routed to{' '}
                  <strong>{formData.branch}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      branch: 'Head Office & Central Branch',
                      subject: '',
                      message: '',
                    });
                  }}
                  style={styles.primaryBtn}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={styles.formStack}>
                <div>
                  <label style={styles.inputLabel}>Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    style={styles.formInput}
                  />
                </div>

                <div>
                  <label style={styles.inputLabel}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    style={styles.formInput}
                  />
                </div>

                <div>
                  <label style={styles.inputLabel}>Preferred Branch</label>
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    style={styles.formInput}
                  >
                    <option value="Head Office & Central Branch">Head Office & Central Branch</option>
                    <option value="Ratnapura Regional Office">Ratnapura Regional Office</option>
                    <option value="Kegalle Divisional Branch">Kegalle Divisional Branch</option>
                    <option value="Southern Regional Hub">Southern Regional Hub</option>
                    <option value="Northern Operations Center">Northern Operations Center</option>
                    <option value="Eastern Service Division">Eastern Service Division</option>
                  </select>
                </div>

                <div>
                  <label style={styles.inputLabel}>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Brief topic of your inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    style={styles.formInput}
                  />
                </div>

                <div>
                  <label style={styles.inputLabel}>Message *</label>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder="Write your message or service request details..."
                    value={formData.message}
                    onChange={handleChange}
                    style={styles.formTextarea}
                  />
                </div>

                <button type="submit" style={styles.submitBtn}>
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>

          <div style={styles.missionBox}>
            <h3 style={styles.mvTitle}>Central Secretariat & Support</h3>
            <p style={styles.mvText}>
              <strong>Address:</strong> No. 42, Main Administrative Complex, City Center
            </p>
            <p style={{ ...styles.mvText, marginTop: '0.75rem' }}>
              <strong>Hotline:</strong> +94 45 222 4100
            </p>
            <p style={{ ...styles.mvText, marginTop: '0.75rem' }}>
              <strong>Email:</strong> info@cesu-org.lk
            </p>
            <hr style={styles.divider} />
            <h3 style={styles.mvTitle}>Operating Hours</h3>
            <p style={styles.mvText}>Monday – Friday: 8:30 AM – 4:30 PM</p>
            <p style={{ ...styles.mvText, marginTop: '0.4rem', color: '#94a3b8' }}>
              Closed on Weekends & Public Holidays
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerInner}>
        <div>
          <strong style={{ color: '#ffffff' }}>CESU Organization</strong> — Excellence & Community Service
        </div>
        <div>© {new Date().getFullYear()} CESU. All rights reserved.</div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <Router>
      <div style={styles.appWrapper}>
        <Navbar />
        <main style={styles.mainContent}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/branches" element={<BranchesPage />} />
            <Route path="/staff" element={<StaffPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

const styles = {
  appWrapper: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    backgroundColor: '#f8fafc',
    color: '#1e293b',
    margin: 0,
  },
  header: {
    backgroundColor: '#0f172a',
    color: '#ffffff',
    boxShadow: '0 2px 12px rgba(0, 0, 0, 0.15)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  navContainer: {
    maxWidth: '1180px',
    margin: '0 auto',
    padding: '0.85rem 1.5rem',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
    color: '#ffffff',
  },
  logoBadge: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontWeight: '800',
    fontSize: '1.1rem',
    padding: '0.45rem 0.7rem',
    borderRadius: '8px',
    letterSpacing: '1px',
  },
  brandTitle: {
    display: 'block',
    fontWeight: '700',
    fontSize: '1.1rem',
    lineHeight: '1.2',
  },
  brandSubtitle: {
    display: 'block',
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  navLinks: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.35rem',
  },
  navLink: {
    color: '#cbd5e1',
    textDecoration: 'none',
    padding: '0.45rem 0.85rem',
    borderRadius: '6px',
    fontSize: '0.92rem',
    fontWeight: '500',
    transition: 'all 0.2s ease',
  },
  activeNavLink: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
  },
  mainContent: {
    flex: 1,
  },
  hero: {
    background: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
    color: '#ffffff',
    padding: '4.5rem 1.5rem 5rem 1.5rem',
    textAlign: 'center',
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  heroTag: {
    display: 'inline-block',
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
    color: '#93c5fd',
    padding: '0.35rem 0.9rem',
    borderRadius: '999px',
    fontSize: '0.78rem',
    fontWeight: '700',
    letterSpacing: '1.2px',
    marginBottom: '1rem',
  },
  heroTitle: {
    fontSize: '2.85rem',
    fontWeight: '800',
    margin: '0 0 1rem 0',
    lineHeight: '1.15',
  },
  heroText: {
    fontSize: '1.12rem',
    color: '#cbd5e1',
    lineHeight: '1.65',
    margin: '0 0 2rem 0',
  },
  heroButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  primaryBtn: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    textDecoration: 'none',
    border: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
    display: 'inline-block',
    cursor: 'pointer',
  },
  secondaryBtn: {
    backgroundColor: 'transparent',
    color: '#ffffff',
    border: '1.5px solid #94a3b8',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '0.95rem',
    display: 'inline-block',
  },
  statsWrapper: {
    maxWidth: '1180px',
    margin: '-2.2rem auto 0 auto',
    padding: '0 1.5rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    backgroundColor: '#ffffff',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)',
    border: '1px solid #e2e8f0',
  },
  statCard: {
    textAlign: 'center',
    padding: '0.5rem',
  },
  statNumber: {
    fontSize: '1.85rem',
    fontWeight: '800',
    color: '#2563eb',
  },
  statLabel: {
    fontSize: '0.88rem',
    color: '#475569',
    fontWeight: '600',
    marginTop: '0.2rem',
  },
  pageBanner: {
    background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
    color: '#ffffff',
    padding: '3rem 1.5rem',
  },
  bannerInner: {
    maxWidth: '1180px',
    margin: '0 auto',
  },
  bannerTag: {
    fontSize: '0.75rem',
    fontWeight: '700',
    letterSpacing: '1.2px',
    color: '#93c5fd',
    textTransform: 'uppercase',
  },
  bannerTitle: {
    fontSize: '2.25rem',
    fontWeight: '800',
    margin: '0.4rem 0',
  },
  bannerSubtitle: {
    color: '#cbd5e1',
    fontSize: '1.05rem',
    margin: 0,
  },
  section: {
    maxWidth: '1180px',
    margin: '0 auto',
    padding: '3.25rem 1.5rem',
  },
  sectionHeading: {
    fontSize: '1.75rem',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#0f172a',
  },
  subHeading: {
    fontSize: '1.45rem',
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 0,
    marginBottom: '1rem',
  },
  twoColGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
    alignItems: 'stretch',
  },
  infoPanel: {
    backgroundColor: '#ffffff',
    padding: '2rem',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 15px rgba(15, 23, 42, 0.05)',
  },
  bodyText: {
    color: '#475569',
    lineHeight: '1.7',
    fontSize: '0.98rem',
    marginBottom: '1rem',
  },
  missionBox: {
    backgroundColor: '#0f172a',
    color: '#ffffff',
    padding: '2rem',
    borderRadius: '12px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  mvItem: {
    padding: '0.5rem 0',
  },
  mvTitle: {
    color: '#60a5fa',
    fontSize: '1.2rem',
    margin: '0 0 0.5rem 0',
  },
  mvText: {
    color: '#e2e8f0',
    lineHeight: '1.6',
    margin: 0,
    fontSize: '0.96rem',
  },
  divider: {
    border: 0,
    borderTop: '1px solid #334155',
    margin: '1.25rem 0',
  },
  valueBadge: {
    display: 'inline-block',
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    fontWeight: '800',
    fontSize: '0.82rem',
    padding: '0.25rem 0.6rem',
    borderRadius: '6px',
    marginBottom: '0.75rem',
  },
  filterBar: {
    backgroundColor: '#ffffff',
    padding: '1.25rem',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    marginBottom: '2rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchInput: {
    flex: '1 1 280px',
    padding: '0.65rem 1rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
    outline: 'none',
  },
  filterPills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.45rem',
  },
  pillBtn: {
    padding: '0.45rem 0.9rem',
    borderRadius: '999px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#f8fafc',
    color: '#334155',
    fontSize: '0.85rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  activePillBtn: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    borderColor: '#2563eb',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '1.75rem',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(15, 23, 42, 0.05)',
    border: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  branchCard: {
    backgroundColor: '#ffffff',
    padding: '1.65rem',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(15, 23, 42, 0.05)',
    border: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  regionBadge: {
    display: 'inline-block',
    backgroundColor: '#dbeafe',
    color: '#1d4ed8',
    fontSize: '0.75rem',
    fontWeight: '700',
    padding: '0.25rem 0.65rem',
    borderRadius: '999px',
    marginBottom: '0.65rem',
  },
  branchDetail: {
    fontSize: '0.9rem',
    color: '#475569',
    margin: '0.4rem 0',
    lineHeight: '1.5',
  },
  branchFooter: {
    marginTop: '1.1rem',
    paddingTop: '0.85rem',
    borderTop: '1px solid #f1f5f9',
    fontSize: '0.82rem',
    color: '#64748b',
    fontWeight: '600',
  },
  staffRole: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#2563eb',
    margin: '0 0 0.75rem 0',
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.5rem',
    marginBottom: '0.5rem',
  },
  dateText: {
    fontSize: '0.8rem',
    color: '#64748b',
    fontWeight: '500',
  },
  textActionBtn: {
    background: 'none',
    border: 'none',
    padding: 0,
    color: '#2563eb',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    textAlign: 'left',
  },
  eventBtn: {
    width: '100%',
    padding: '0.7rem 1rem',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontWeight: '600',
    fontSize: '0.92rem',
    cursor: 'pointer',
  },
  registeredBtn: {
    backgroundColor: '#0f766e',
  },
  formStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  inputLabel: {
    display: 'block',
    fontSize: '0.88rem',
    fontWeight: '600',
    color: '#334155',
    marginBottom: '0.35rem',
  },
  formInput: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '0.65rem 0.85rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
    backgroundColor: '#ffffff',
  },
  formTextarea: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '0.65rem 0.85rem',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    resize: 'vertical',
  },
  submitBtn: {
    padding: '0.8rem 1.25rem',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontWeight: '600',
    fontSize: '0.98rem',
    cursor: 'pointer',
    marginTop: '0.25rem',
  },
  successBox: {
    backgroundColor: '#f0fdfa',
    border: '1px solid #99f6e4',
    padding: '1.5rem',
    borderRadius: '10px',
  },
  cardTitle: {
    fontSize: '1.2rem',
    fontWeight: '700',
    margin: '0 0 0.65rem 0',
    color: '#0f172a',
  },
  cardDesc: {
    fontSize: '0.95rem',
    color: '#475569',
    lineHeight: '1.6',
    margin: '0 0 1.25rem 0',
  },
  cardLink: {
    color: '#2563eb',
    fontWeight: '600',
    textDecoration: 'none',
    fontSize: '0.95rem',
  },
  placeholderBox: {
    backgroundColor: '#ffffff',
    padding: '3rem 2rem',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 4px 15px rgba(15, 23, 42, 0.05)',
    border: '1px solid #e2e8f0',
  },
  footer: {
    backgroundColor: '#0f172a',
    color: '#94a3b8',
    padding: '1.5rem',
    fontSize: '0.9rem',
  },
  footerInner: {
    maxWidth: '1180px',
    margin: '0 auto',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: '0.75rem',
  },
};

export default App;
