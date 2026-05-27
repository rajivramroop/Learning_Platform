// ═══════════════════════════════════════════════════════════════════
//  COMPTIA STUDY HUB — ALL DATA
//  Network+ N10-009 & Security+ SY0-701
// ═══════════════════════════════════════════════════════════════════

// ─────────────── NETWORK+ DOMAINS ───────────────
const NET_DOMAINS = [
  {
    id: "net1",
    num: "Domain 1.0",
    title: "Networking Concepts",
    pct: 24,
    accent: "#22d3ee",
    summary: "OSI model, TCP/IP, ports, protocols, IP addressing, subnetting, cloud concepts, and network services.",
    content: `
<h4>The OSI Model — 7 Layers</h4>
<p>The OSI model is the foundational framework for understanding how data moves across a network. Memorize every layer, its function, protocols, and associated hardware.</p>
<div class="visual-box">
  <table class="osi-table">
    <tr><th>Layer</th><th>Name</th><th>Function</th><th>Protocols / Devices</th><th>PDU</th></tr>
    <tr><td><span class="layer-badge" style="background:rgba(244,114,182,0.2);color:#f472b6;">7</span></td><td>Application</td><td>User interface, resource sharing</td><td>HTTP, FTP, SMTP, DNS, DHCP, SNMP</td><td>Data</td></tr>
    <tr><td><span class="layer-badge" style="background:rgba(251,146,60,0.2);color:#fb923c;">6</span></td><td>Presentation</td><td>Encryption, compression, translation</td><td>SSL/TLS, JPEG, ASCII, MPEG</td><td>Data</td></tr>
    <tr><td><span class="layer-badge" style="background:rgba(251,191,36,0.2);color:#fbbf24;">5</span></td><td>Session</td><td>Session management, dialog control</td><td>NetBIOS, PPTP, RPC, SCP</td><td>Data</td></tr>
    <tr><td><span class="layer-badge" style="background:rgba(52,211,153,0.2);color:#34d399;">4</span></td><td>Transport</td><td>Reliable/unreliable delivery, segmentation</td><td>TCP, UDP</td><td>Segment</td></tr>
    <tr><td><span class="layer-badge" style="background:rgba(34,211,238,0.2);color:#22d3ee;">3</span></td><td>Network</td><td>Logical addressing, routing</td><td>IP, ICMP, OSPF, BGP — Routers</td><td>Packet</td></tr>
    <tr><td><span class="layer-badge" style="background:rgba(129,140,248,0.2);color:#818cf8;">2</span></td><td>Data Link</td><td>MAC addressing, framing, error detection</td><td>Ethernet, ARP, PPP — Switches, Bridges</td><td>Frame</td></tr>
    <tr><td><span class="layer-badge" style="background:rgba(167,139,250,0.2);color:#a78bfa;">1</span></td><td>Physical</td><td>Bit transmission, cables, signals</td><td>Cat5/6, Fiber, Wi-Fi signals — Hubs, NICs</td><td>Bits</td></tr>
  </table>
</div>

<h4>TCP vs UDP</h4>
<p><strong>TCP (Transmission Control Protocol)</strong> — Connection-oriented, uses a three-way handshake (SYN → SYN-ACK → ACK). Guarantees ordered, reliable delivery. Used by HTTP, FTP, SSH, SMTP.</p>
<p><strong>UDP (User Datagram Protocol)</strong> — Connectionless, no handshake. Fast but no delivery guarantee. Used by DNS (queries), DHCP, TFTP, VoIP, streaming, SNMP.</p>

<h4>Common Ports — Must Memorize</h4>
<div class="port-grid">
  <div class="port-chip"><span class="port-num">20/21</span><span class="port-name">FTP</span></div>
  <div class="port-chip"><span class="port-num">22</span><span class="port-name">SSH/SFTP</span></div>
  <div class="port-chip"><span class="port-num">23</span><span class="port-name">Telnet</span></div>
  <div class="port-chip"><span class="port-num">25</span><span class="port-name">SMTP</span></div>
  <div class="port-chip"><span class="port-num">53</span><span class="port-name">DNS</span></div>
  <div class="port-chip"><span class="port-num">67/68</span><span class="port-name">DHCP</span></div>
  <div class="port-chip"><span class="port-num">69</span><span class="port-name">TFTP</span></div>
  <div class="port-chip"><span class="port-num">80</span><span class="port-name">HTTP</span></div>
  <div class="port-chip"><span class="port-num">110</span><span class="port-name">POP3</span></div>
  <div class="port-chip"><span class="port-num">143</span><span class="port-name">IMAP</span></div>
  <div class="port-chip"><span class="port-num">161/162</span><span class="port-name">SNMP</span></div>
  <div class="port-chip"><span class="port-num">389</span><span class="port-name">LDAP</span></div>
  <div class="port-chip"><span class="port-num">443</span><span class="port-name">HTTPS</span></div>
  <div class="port-chip"><span class="port-num">445</span><span class="port-name">SMB</span></div>
  <div class="port-chip"><span class="port-num">636</span><span class="port-name">LDAPS</span></div>
  <div class="port-chip"><span class="port-num">993</span><span class="port-name">IMAPS</span></div>
  <div class="port-chip"><span class="port-num">995</span><span class="port-name">POP3S</span></div>
  <div class="port-chip"><span class="port-num">1433</span><span class="port-name">MS-SQL</span></div>
  <div class="port-chip"><span class="port-num">3306</span><span class="port-name">MySQL</span></div>
  <div class="port-chip"><span class="port-num">3389</span><span class="port-name">RDP</span></div>
</div>

<h4>IP Addressing &amp; Subnetting</h4>
<p><strong>IPv4:</strong> 32-bit address, written in dotted decimal (e.g., 192.168.1.0). Classes: A (1-126), B (128-191), C (192-223). Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.</p>
<p><strong>IPv6:</strong> 128-bit address in hexadecimal (e.g., fe80::1). Link-local starts with fe80, global unicast with 2000::/3. No broadcast — uses multicast and anycast.</p>
<p><strong>Subnetting:</strong> Divides a network into smaller segments. The subnet mask determines the network vs. host portions. A /24 mask (255.255.255.0) gives 254 usable hosts. Each additional bit borrowed halves the hosts and doubles the subnets.</p>
<div class="visual-box">
  <p style="font-family:'JetBrains Mono',monospace;font-size:0.82rem;color:var(--text-dim);margin-bottom:0.5rem;">Example: 192.168.1.0 /26 (255.255.255.192)</p>
  <div class="subnet-demo">
    <div class="subnet-bit net">11000000</div><div class="subnet-bit net">10101000</div><div class="subnet-bit net">00000001</div><div class="subnet-bit"><span style="color:var(--accent-net)">00</span><span style="color:var(--accent-sec)">000000</span></div>
  </div>
  <p style="font-size:0.82rem;color:var(--text-secondary);margin-top:0.5rem;"><span style="color:var(--accent-net)">■ Network bits (26)</span> &nbsp; <span style="color:var(--accent-sec)">■ Host bits (6)</span> — Gives 4 subnets of 62 usable hosts each.</p>
</div>

<h4>Cloud &amp; Virtualization Concepts</h4>
<p><strong>IaaS</strong> (Infrastructure as a Service): Virtual machines, storage, networks. You manage the OS and up. (AWS EC2, Azure VMs)</p>
<p><strong>PaaS</strong> (Platform as a Service): Managed runtime — deploy code, provider handles OS/patching. (Heroku, Azure App Service)</p>
<p><strong>SaaS</strong> (Software as a Service): Fully managed apps. (Office 365, Gmail)</p>
<p><strong>Deployment models:</strong> Public (shared, multi-tenant), Private (dedicated), Hybrid (mix), Community (shared among similar orgs).</p>

<h4>Network Services</h4>
<p><strong>DHCP:</strong> Automatically assigns IP config. DORA process — Discover → Offer → Request → Acknowledge. Uses ports 67 (server) and 68 (client).</p>
<p><strong>DNS:</strong> Resolves domain names to IPs. Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), PTR (reverse), TXT (SPF/DKIM), NS (nameserver), SOA (authority).</p>
<p><strong>NAT/PAT:</strong> NAT translates private IPs to public. PAT (Port Address Translation) allows many internal hosts to share one public IP using different port numbers.</p>
`
  },
  {
    id: "net2",
    num: "Domain 2.0",
    title: "Network Implementation",
    pct: 20,
    accent: "#34d399",
    summary: "Routing, switching, wireless standards, WAN technologies, cabling, and network device configuration.",
    content: `
<h4>Routing Concepts</h4>
<p><strong>Static routing:</strong> Manually configured routes. Simple but doesn't adapt to changes. Good for small, predictable networks.</p>
<p><strong>Dynamic routing protocols:</strong></p>
<ul>
  <li><strong>RIP (Routing Information Protocol):</strong> Distance-vector, max 15 hops, slow convergence. Legacy.</li>
  <li><strong>OSPF (Open Shortest Path First):</strong> Link-state, uses cost metric (bandwidth). Supports areas, fast convergence. Most common interior protocol.</li>
  <li><strong>EIGRP:</strong> Cisco hybrid (advanced distance-vector). Uses bandwidth + delay, fast convergence.</li>
  <li><strong>BGP (Border Gateway Protocol):</strong> Path-vector, the "protocol of the Internet." Routes between autonomous systems (AS). Exterior gateway protocol.</li>
</ul>
<p><strong>Administrative Distance (AD):</strong> Lower = more trusted. Connected: 0, Static: 1, EIGRP: 90, OSPF: 110, RIP: 120.</p>

<h4>Switching Concepts</h4>
<p><strong>VLANs:</strong> Logically segment a switch into separate broadcast domains. VLAN 1 is default (native). Trunk ports carry multiple VLANs using 802.1Q tagging.</p>
<p><strong>STP (Spanning Tree Protocol):</strong> Prevents Layer 2 loops by blocking redundant paths. Root bridge election, port states: Blocking → Listening → Learning → Forwarding. RSTP (802.1w) converges faster.</p>
<p><strong>Port mirroring / SPAN:</strong> Copies traffic from one port to another for monitoring. Used with IDS/packet analyzers.</p>
<p><strong>Link aggregation (LACP / 802.3ad):</strong> Bonds multiple physical links into one logical link for bandwidth and redundancy.</p>

<h4>Wireless Standards (802.11)</h4>
<div class="visual-box">
  <table class="osi-table">
    <tr><th>Standard</th><th>Band</th><th>Max Speed</th><th>Name</th></tr>
    <tr><td>802.11a</td><td>5 GHz</td><td>54 Mbps</td><td>—</td></tr>
    <tr><td>802.11b</td><td>2.4 GHz</td><td>11 Mbps</td><td>—</td></tr>
    <tr><td>802.11g</td><td>2.4 GHz</td><td>54 Mbps</td><td>—</td></tr>
    <tr><td>802.11n</td><td>2.4/5 GHz</td><td>600 Mbps</td><td>Wi-Fi 4</td></tr>
    <tr><td>802.11ac</td><td>5 GHz</td><td>6.9 Gbps</td><td>Wi-Fi 5</td></tr>
    <tr><td>802.11ax</td><td>2.4/5/6 GHz</td><td>9.6 Gbps</td><td>Wi-Fi 6/6E</td></tr>
  </table>
</div>
<p><strong>Wireless security:</strong> WPA2 uses AES-CCMP. WPA3 uses SAE (Simultaneous Authentication of Equals) for stronger key exchange. Enterprise mode uses RADIUS/802.1X; Personal mode uses a pre-shared key (PSK).</p>

<h4>Cabling &amp; Connectors</h4>
<ul>
  <li><strong>Cat5e:</strong> 1 Gbps, 100m — minimum for modern networks</li>
  <li><strong>Cat6:</strong> 10 Gbps up to 55m, 1 Gbps at 100m</li>
  <li><strong>Cat6a:</strong> 10 Gbps at full 100m</li>
  <li><strong>Cat8:</strong> 25/40 Gbps, 30m — data centers</li>
  <li><strong>Single-mode fiber (SMF):</strong> Long distance (km+), smaller core, laser, yellow jacket</li>
  <li><strong>Multi-mode fiber (MMF):</strong> Short distance (~550m for 10G), larger core, LED, orange/aqua jacket</li>
  <li><strong>Connectors:</strong> RJ45 (copper Ethernet), LC/SC/ST/MTRJ (fiber), F-type (coax)</li>
</ul>
<p><strong>T568A vs T568B:</strong> Wiring standards for RJ45. T568B is more common in the US. A crossover cable uses T568A on one end and T568B on the other — though modern switches auto-detect (Auto-MDI/MDIX).</p>
`
  },
  {
    id: "net3",
    num: "Domain 3.0",
    title: "Network Operations",
    pct: 18,
    accent: "#fbbf24",
    summary: "Monitoring, documentation, backup, disaster recovery, high availability, SLAs, and organizational policies.",
    content: `
<h4>Network Monitoring</h4>
<p><strong>SNMP (Simple Network Management Protocol):</strong> Monitors and manages network devices. Uses OIDs (Object Identifiers) organized in a MIB (Management Information Base). Versions: v1 (community strings, plaintext), v2c (bulk ops, still plaintext), v3 (encryption + authentication — always prefer v3).</p>
<p><strong>Syslog:</strong> Centralized logging from network devices. Severity levels 0-7 (Emergency → Debug). Port 514. Critical for troubleshooting and compliance.</p>
<p><strong>NetFlow / sFlow / IPFIX:</strong> Flow-based traffic analysis — shows who is talking to whom, how much, and when. Great for baseline analysis and detecting anomalies.</p>

<h4>Network Documentation</h4>
<ul>
  <li><strong>Network diagrams:</strong> Physical (actual cable runs, rack locations) and Logical (IP schemes, VLANs, routing)</li>
  <li><strong>Wiring documentation:</strong> Patch panel labels, cable schedules, MDF/IDF locations</li>
  <li><strong>IP address management (IPAM):</strong> Tracks IP allocation, prevents conflicts</li>
  <li><strong>Change management:</strong> Formal process: Request → Review → Approve → Implement → Document. Prevents unauthorized changes.</li>
  <li><strong>Baselines:</strong> Normal performance metrics (bandwidth, latency, CPU utilization) — deviations signal problems</li>
</ul>

<h4>High Availability &amp; Disaster Recovery</h4>
<p><strong>MTTR (Mean Time To Repair):</strong> Average time to fix a failure. Lower = better.</p>
<p><strong>MTBF (Mean Time Between Failures):</strong> Average time between failures. Higher = more reliable.</p>
<p><strong>RTO (Recovery Time Objective):</strong> Max acceptable downtime after a disaster.</p>
<p><strong>RPO (Recovery Point Objective):</strong> Max acceptable data loss in time (e.g., last 4 hours of data).</p>
<p><strong>Redundancy:</strong> NIC teaming, dual power supplies, redundant links (LACP), server clustering, load balancers, hot/warm/cold sites.</p>

<h4>Backup Types</h4>
<ul>
  <li><strong>Full:</strong> Copies everything. Slowest backup, fastest restore.</li>
  <li><strong>Incremental:</strong> Only data changed since last backup (any type). Fast backup, slow restore (need all increments).</li>
  <li><strong>Differential:</strong> Data changed since last full backup. Medium backup speed, medium restore speed.</li>
  <li><strong>Snapshot:</strong> Point-in-time image of a VM or volume. Quick but depends on underlying storage.</li>
</ul>
`
  },
  {
    id: "net4",
    num: "Domain 4.0",
    title: "Network Security",
    pct: 18,
    accent: "#f472b6",
    summary: "Firewalls, IDS/IPS, VPNs, authentication, access control, wireless security, and common attacks.",
    content: `
<h4>Security Devices &amp; Technologies</h4>
<p><strong>Firewall types:</strong> Stateless (packet filter — examines headers only), Stateful (tracks connections), NGFW (Next-Gen — deep packet inspection, application awareness, IPS integration), UTM (Unified Threat Management — all-in-one).</p>
<p><strong>IDS vs IPS:</strong> IDS (Intrusion Detection System) monitors and alerts — passive. IPS (Intrusion Prevention System) monitors and blocks — inline. Both use signature-based (known threats) or anomaly-based (behavioral) detection.</p>
<p><strong>VPN types:</strong> Site-to-site (connects two networks — always-on tunnel) vs. Client-to-site (remote access — user connects in). IPsec uses AH (authentication) + ESP (encryption). SSL/TLS VPN runs over HTTPS (port 443), easier through firewalls.</p>

<h4>Authentication &amp; Access Control</h4>
<p><strong>AAA model:</strong> Authentication (who are you?), Authorization (what can you do?), Accounting (what did you do?).</p>
<p><strong>RADIUS:</strong> Remote Authentication Dial-In User Service. Centralizes authentication. Ports 1812/1813. Encrypts password only. Used for network access (Wi-Fi, VPN).</p>
<p><strong>TACACS+:</strong> Cisco-developed. Encrypts entire payload. Separates AAA functions. Port 49. Preferred for device administration.</p>
<p><strong>802.1X:</strong> Port-based Network Access Control. Supplicant (client) → Authenticator (switch/AP) → Authentication Server (RADIUS). Devices must authenticate before getting network access.</p>

<h4>Common Network Attacks</h4>
<ul>
  <li><strong>DoS/DDoS:</strong> Flood target with traffic. DDoS uses botnets. Variants: SYN flood, UDP flood, amplification attacks.</li>
  <li><strong>ARP spoofing/poisoning:</strong> Attacker sends fake ARP replies, redirecting traffic through themselves (MITM). Mitigate with Dynamic ARP Inspection (DAI).</li>
  <li><strong>DNS poisoning:</strong> Corrupts DNS cache to redirect users to malicious sites. Use DNSSEC to validate responses.</li>
  <li><strong>VLAN hopping:</strong> Attacker crafts double-tagged 802.1Q frames to jump between VLANs. Mitigate by setting native VLAN to unused VLAN, explicitly tagging native VLAN.</li>
  <li><strong>Rogue DHCP:</strong> Unauthorized DHCP server hands out malicious configurations. Mitigate with DHCP snooping.</li>
  <li><strong>Deauthentication attack:</strong> Sends spoofed deauth frames to disconnect wireless clients. WPA3's Protected Management Frames (PMF/802.11w) mitigates this.</li>
</ul>
`
  },
  {
    id: "net5",
    num: "Domain 5.0",
    title: "Network Troubleshooting",
    pct: 20,
    accent: "#a78bfa",
    summary: "Troubleshooting methodology, command-line tools, cable testing, wireless issues, and common network problems.",
    content: `
<h4>CompTIA Troubleshooting Methodology</h4>
<ol style="padding-left:1.25rem;color:var(--text-secondary);font-size:0.92rem;">
  <li>Identify the problem (gather info, question users, identify symptoms)</li>
  <li>Establish a theory of probable cause (question the obvious, consider multiple approaches)</li>
  <li>Test the theory to determine cause</li>
  <li>Establish a plan of action to resolve the problem and identify potential effects</li>
  <li>Implement the solution or escalate as necessary</li>
  <li>Verify full system functionality and implement preventive measures</li>
  <li>Document findings, actions, and outcomes</li>
</ol>

<h4>Essential CLI Tools</h4>
<div class="visual-box">
  <table class="cmd-table">
    <tr><th>Command</th><th>Purpose</th><th>Key Usage</th></tr>
    <tr><td><code>ping</code></td><td>Test reachability (ICMP echo)</td><td>ping 8.8.8.8 — tests basic connectivity</td></tr>
    <tr><td><code>tracert / traceroute</code></td><td>Show path packets take</td><td>Identify where traffic stops or slows</td></tr>
    <tr><td><code>ipconfig / ifconfig / ip</code></td><td>View/manage IP configuration</td><td>ipconfig /all — full adapter details</td></tr>
    <tr><td><code>nslookup / dig</code></td><td>Query DNS records</td><td>nslookup example.com — resolve A record</td></tr>
    <tr><td><code>netstat / ss</code></td><td>Show active connections &amp; listening ports</td><td>netstat -an — all connections, numeric</td></tr>
    <tr><td><code>arp -a</code></td><td>View ARP cache (IP ↔ MAC mappings)</td><td>Detect ARP spoofing</td></tr>
    <tr><td><code>nmap</code></td><td>Network/port scanner</td><td>nmap -sV 192.168.1.0/24 — scan subnet</td></tr>
    <tr><td><code>tcpdump / Wireshark</code></td><td>Packet capture &amp; analysis</td><td>Deep traffic inspection</td></tr>
    <tr><td><code>pathping</code></td><td>Combines ping + tracert (Windows)</td><td>Shows packet loss at each hop</td></tr>
    <tr><td><code>route print</code></td><td>Display routing table</td><td>Verify routes are correct</td></tr>
  </table>
</div>

<h4>Common Network Issues</h4>
<ul>
  <li><strong>Incorrect subnet mask:</strong> Host appears on wrong network, can't communicate with local devices.</li>
  <li><strong>Duplicate IP address:</strong> Two devices same IP — intermittent connectivity. DHCP prevents this; check for static conflicts.</li>
  <li><strong>Default gateway missing:</strong> Can reach local subnet but nothing beyond it.</li>
  <li><strong>DNS failure:</strong> Can ping IPs but not domain names. Check DNS server settings.</li>
  <li><strong>Cable issues:</strong> Crosstalk (NEXT), attenuation (signal loss over distance), EMI (electromagnetic interference), bad termination. Test with cable certifier or TDR.</li>
  <li><strong>Wireless:</strong> Channel overlap (use 1, 6, 11 on 2.4 GHz), signal degradation from walls/distance, co-channel vs. adjacent-channel interference.</li>
</ul>
`
  }
];

// ─────────────── SECURITY+ DOMAINS ───────────────
const SEC_DOMAINS = [
  {
    id: "sec1",
    num: "Domain 1.0",
    title: "General Security Concepts",
    pct: 12,
    accent: "#f472b6",
    summary: "Security controls, fundamental concepts (CIA triad, AAA), zero trust, gap analysis, and security frameworks.",
    content: `
<h4>The CIA Triad</h4>
<p>The foundation of all information security. Every control exists to protect one or more of these.</p>
<div class="cia-visual">
  <div class="cia-pillar" style="border-color:rgba(34,211,238,0.3);">
    <div class="cia-icon">🔒</div>
    <h5 style="color:var(--accent-net);">Confidentiality</h5>
    <p>Only authorized parties can access data. Achieved through encryption, access controls, and data classification.</p>
  </div>
  <div class="cia-pillar" style="border-color:rgba(52,211,153,0.3);">
    <div class="cia-icon">✅</div>
    <h5 style="color:var(--accent-green);">Integrity</h5>
    <p>Data is accurate and unaltered. Achieved through hashing, digital signatures, and checksums.</p>
  </div>
  <div class="cia-pillar" style="border-color:rgba(251,191,36,0.3);">
    <div class="cia-icon">⚡</div>
    <h5 style="color:var(--accent-yellow);">Availability</h5>
    <p>Systems and data are accessible when needed. Achieved through redundancy, backups, and fault tolerance.</p>
  </div>
</div>

<h4>Non-repudiation</h4>
<p>Prevents a party from denying an action. Digital signatures provide non-repudiation — the signer can't deny they signed because only their private key could have produced the signature.</p>

<h4>AAA Framework</h4>
<p><strong>Authentication:</strong> Proving identity — something you know (password), something you have (token), something you are (biometric).</p>
<p><strong>Authorization:</strong> Determining what the authenticated user can access. Role-based, rule-based, or attribute-based access control.</p>
<p><strong>Accounting:</strong> Logging and tracking user activities for audit and forensic purposes.</p>

<h4>Security Control Categories</h4>
<ul>
  <li><strong>Technical:</strong> Firewalls, encryption, IDS/IPS, ACLs — implemented through technology</li>
  <li><strong>Managerial/Administrative:</strong> Policies, procedures, training, risk assessments — governance</li>
  <li><strong>Operational:</strong> Guards, awareness programs, change management — people/process</li>
  <li><strong>Physical:</strong> Locks, cameras, fences, mantraps — physical barriers</li>
</ul>
<p><strong>Control types:</strong> Preventive (stop attacks), Detective (identify attacks), Corrective (fix after attack), Deterrent (discourage attacks), Compensating (alternative when primary fails), Directive (policies/mandates).</p>

<h4>Zero Trust Architecture</h4>
<p>"Never trust, always verify." Core principles:</p>
<ul>
  <li>Verify every user and device, even inside the network</li>
  <li>Least privilege access — minimum necessary permissions</li>
  <li>Microsegmentation — fine-grained network zones</li>
  <li>Continuous validation — not just at login</li>
  <li>Assume breach — design as if attackers are already inside</li>
</ul>
<p>Key components: identity provider, policy engine, policy enforcement points, SDP (Software-Defined Perimeter).</p>
`
  },
  {
    id: "sec2",
    num: "Domain 2.0",
    title: "Threats, Vulnerabilities & Mitigations",
    pct: 22,
    accent: "#f87171",
    summary: "Threat actors, attack types (social engineering, malware, application, network), vulnerability types, and mitigation techniques.",
    content: `
<h4>Threat Actors</h4>
<ul>
  <li><strong>Nation-state:</strong> Government-sponsored, highly sophisticated, APT (Advanced Persistent Threat). Motivated by espionage, disruption.</li>
  <li><strong>Organized crime:</strong> Financially motivated. Ransomware, identity theft, fraud.</li>
  <li><strong>Hacktivists:</strong> Politically/socially motivated. Defacement, DDoS, data leaks.</li>
  <li><strong>Insider threat:</strong> Current/former employees. May be intentional or negligent. Hardest to detect.</li>
  <li><strong>Script kiddies:</strong> Low skill, use existing tools. Opportunistic.</li>
  <li><strong>Shadow IT:</strong> Unauthorized technology use within an org. Creates unmanaged risk.</li>
</ul>

<h4>Social Engineering Attacks</h4>
<ul>
  <li><strong>Phishing:</strong> Fraudulent emails posing as legitimate. Spear phishing targets specific individuals. Whaling targets executives.</li>
  <li><strong>Vishing:</strong> Voice phishing (phone calls). Smishing: SMS phishing.</li>
  <li><strong>Pretexting:</strong> Creating a fabricated scenario to extract information.</li>
  <li><strong>Baiting:</strong> Leaving infected USB drives or offering free downloads.</li>
  <li><strong>Tailgating/Piggybacking:</strong> Following authorized person through secure door.</li>
  <li><strong>Watering hole:</strong> Compromising a website frequented by the target group.</li>
  <li><strong>Business Email Compromise (BEC):</strong> Impersonating executives to authorize wire transfers or data release.</li>
</ul>

<h4>Malware Types</h4>
<ul>
  <li><strong>Ransomware:</strong> Encrypts files, demands payment. Variants may exfiltrate data first (double extortion).</li>
  <li><strong>Trojan:</strong> Disguised as legitimate software. RAT (Remote Access Trojan) gives attacker control.</li>
  <li><strong>Worm:</strong> Self-replicating, spreads without user action. Exploits network vulnerabilities.</li>
  <li><strong>Rootkit:</strong> Hides deep in OS/firmware, extremely hard to detect. May survive reimaging.</li>
  <li><strong>Keylogger:</strong> Records keystrokes. Can be software or hardware.</li>
  <li><strong>Spyware/Adware:</strong> Monitors activity, displays unwanted ads, collects data.</li>
  <li><strong>Logic bomb:</strong> Malicious code triggered by a condition (date, event, user action).</li>
  <li><strong>Fileless malware:</strong> Lives in memory, uses legitimate tools (PowerShell, WMI). No files on disk to detect.</li>
</ul>

<h4>Application Attacks</h4>
<ul>
  <li><strong>SQL injection:</strong> Inserts malicious SQL into input fields. Mitigate with parameterized queries / input validation.</li>
  <li><strong>XSS (Cross-Site Scripting):</strong> Injects malicious scripts into web pages viewed by others. Stored (persistent) vs. Reflected (in URL).</li>
  <li><strong>CSRF (Cross-Site Request Forgery):</strong> Tricks authenticated user into making unwanted requests.</li>
  <li><strong>Buffer overflow:</strong> Writes data beyond buffer boundary, potentially executing arbitrary code.</li>
  <li><strong>Directory traversal:</strong> Uses ../ to access files outside intended directory.</li>
  <li><strong>Privilege escalation:</strong> Vertical (gain higher privileges) or Horizontal (access another user's resources).</li>
</ul>
`
  },
  {
    id: "sec3",
    num: "Domain 3.0",
    title: "Security Architecture",
    pct: 18,
    accent: "#22d3ee",
    summary: "Secure network architecture, cloud security, infrastructure concepts, cryptography, and PKI.",
    content: `
<h4>Network Security Architecture</h4>
<p><strong>DMZ (Demilitarized Zone):</strong> Network segment between external and internal networks. Hosts public-facing services (web, email, DNS). Protected by firewalls on both sides.</p>
<p><strong>Network segmentation:</strong> Dividing network into zones based on trust/function. VLANs, subnets, firewalls between segments. Limits lateral movement.</p>
<p><strong>Jump server / Bastion host:</strong> Hardened server used as a single access point to manage systems in another security zone.</p>
<p><strong>Honeypot / Honeynet:</strong> Decoy systems to attract attackers and study their methods. Honeyfile = decoy file.</p>

<h4>Cryptography Fundamentals</h4>
<p><strong>Symmetric encryption:</strong> Same key encrypts and decrypts. Fast. AES (128/256-bit) is the standard. Others: 3DES (legacy), Blowfish, ChaCha20. Challenge: key distribution.</p>
<p><strong>Asymmetric encryption:</strong> Key pair (public + private). Public encrypts, private decrypts (or private signs, public verifies). RSA, ECC, Diffie-Hellman. Slower but solves key exchange.</p>
<p><strong>Hashing:</strong> One-way function producing fixed-length digest. Used for integrity verification and password storage. SHA-256 (secure), MD5/SHA-1 (deprecated — collision vulnerabilities). Salting prevents rainbow table attacks on passwords.</p>
<p><strong>Digital signatures:</strong> Hash the message → encrypt hash with sender's private key. Recipient decrypts with sender's public key and compares hashes. Provides integrity, authentication, and non-repudiation.</p>

<h4>PKI (Public Key Infrastructure)</h4>
<ul>
  <li><strong>CA (Certificate Authority):</strong> Trusted entity that issues digital certificates. Root CA → Intermediate CA → End-entity certificates.</li>
  <li><strong>Certificate contents:</strong> Subject, public key, issuer (CA), validity period, serial number, digital signature.</li>
  <li><strong>CRL (Certificate Revocation List):</strong> Published list of revoked certificates.</li>
  <li><strong>OCSP (Online Certificate Status Protocol):</strong> Real-time certificate validity check. Faster than CRL.</li>
  <li><strong>Certificate types:</strong> DV (Domain Validation), OV (Organization Validation), EV (Extended Validation), wildcard (*.example.com), SAN (multiple domains).</li>
  <li><strong>Key escrow:</strong> Trusted third party holds a copy of encryption keys for recovery.</li>
</ul>

<h4>Cloud Security</h4>
<p><strong>Shared responsibility model:</strong> Cloud provider secures the infrastructure (physical, hypervisor); customer secures their data, configurations, access controls, and applications.</p>
<p><strong>CASB (Cloud Access Security Broker):</strong> Policy enforcement between users and cloud services. Visibility, compliance, data security, threat protection.</p>
<p><strong>Key cloud threats:</strong> Misconfigured storage buckets, excessive permissions, insecure APIs, account hijacking, data residency/sovereignty issues.</p>
`
  },
  {
    id: "sec4",
    num: "Domain 4.0",
    title: "Security Operations",
    pct: 28,
    accent: "#34d399",
    summary: "Vulnerability management, monitoring, incident response, digital forensics, automation, and security awareness.",
    content: `
<h4>Vulnerability Management</h4>
<p><strong>Vulnerability scanning:</strong> Automated tools (Nessus, Qualys, OpenVAS) scan for known vulnerabilities. Credentialed scans are more thorough. Produces reports with CVE IDs and severity scores (CVSS).</p>
<p><strong>Penetration testing:</strong> Authorized simulated attack. Phases: Planning/scoping → Reconnaissance → Scanning/enumeration → Exploitation → Reporting. Types: Black box (no info), White box (full info), Gray box (partial).</p>
<p><strong>Patch management:</strong> Identify → Test → Deploy → Verify. Critical patches faster, but always test in staging first. Maintain a patch schedule.</p>

<h4>Security Monitoring</h4>
<p><strong>SIEM (Security Information and Event Management):</strong> Collects logs from everywhere (servers, firewalls, endpoints), correlates events, generates alerts. Key features: log aggregation, correlation rules, dashboards, compliance reporting. Examples: Splunk, Microsoft Sentinel, Elastic SIEM.</p>
<p><strong>SOAR (Security Orchestration, Automation, and Response):</strong> Automates incident response playbooks. Reduces response time. Integrates with SIEM, ticketing, and other tools.</p>
<p><strong>EDR/XDR:</strong> EDR (Endpoint Detection &amp; Response) monitors endpoints for suspicious behavior. XDR extends this across email, network, cloud, etc.</p>

<h4>Incident Response Process</h4>
<ol style="padding-left:1.25rem;color:var(--text-secondary);font-size:0.92rem;">
  <li><strong>Preparation:</strong> IR plan, team, tools, communication procedures, training</li>
  <li><strong>Detection &amp; Analysis:</strong> Identify indicators of compromise (IoCs), determine scope and severity</li>
  <li><strong>Containment:</strong> Short-term (isolate affected systems) and long-term (patch, harden)</li>
  <li><strong>Eradication:</strong> Remove the threat — malware, compromised accounts, vulnerabilities</li>
  <li><strong>Recovery:</strong> Restore systems, verify clean, monitor for recurrence</li>
  <li><strong>Lessons learned:</strong> Post-incident review. What happened, how to prevent it, update procedures</li>
</ol>

<h4>Digital Forensics</h4>
<p><strong>Order of volatility:</strong> Collect most volatile evidence first: CPU registers → RAM → swap/pagefile → disk → remote logs → archival.</p>
<p><strong>Chain of custody:</strong> Documents who handled evidence, when, and how. Essential for legal proceedings.</p>
<p><strong>Forensic imaging:</strong> Bit-for-bit copy of a drive (dd, FTK Imager). Always work on the copy, never the original. Verify with hash comparison.</p>
<p><strong>Legal hold:</strong> Preserving all relevant data when litigation is anticipated. Overrides normal retention/deletion policies.</p>

<h4>Security Awareness</h4>
<p>Human element is the weakest link. Effective programs include: phishing simulations, role-based training, security policies acknowledgment, clean desk policies, social engineering awareness, reporting procedures, and regular refreshers.</p>
`
  },
  {
    id: "sec5",
    num: "Domain 5.0",
    title: "Security Program Management",
    pct: 20,
    accent: "#fbbf24",
    summary: "Governance, risk management, compliance, data privacy, frameworks (NIST, ISO), and business continuity.",
    content: `
<h4>Governance &amp; Compliance</h4>
<p><strong>Security policies:</strong> AUP (Acceptable Use Policy), password policy, data classification policy, incident response policy, BYOD policy, change management policy.</p>
<p><strong>Frameworks &amp; Standards:</strong></p>
<ul>
  <li><strong>NIST CSF (Cybersecurity Framework):</strong> Identify → Protect → Detect → Respond → Recover. Voluntary, widely adopted.</li>
  <li><strong>NIST RMF (Risk Management Framework):</strong> Categorize → Select → Implement → Assess → Authorize → Monitor.</li>
  <li><strong>ISO 27001/27002:</strong> International standard for ISMS (Information Security Management System). 27001 = requirements, 27002 = controls guidance.</li>
  <li><strong>CIS Controls:</strong> Prioritized list of cybersecurity best practices (18 controls).</li>
  <li><strong>SOC 2:</strong> Audit standard for service providers — Trust Service Criteria: Security, Availability, Processing Integrity, Confidentiality, Privacy.</li>
</ul>

<h4>Regulations</h4>
<ul>
  <li><strong>GDPR:</strong> EU data privacy regulation. Right to erasure, data portability, 72-hour breach notification, consent requirements. Applies to any org handling EU residents' data.</li>
  <li><strong>HIPAA:</strong> US healthcare data protection. PHI (Protected Health Information). Requires administrative, physical, and technical safeguards.</li>
  <li><strong>PCI DSS:</strong> Payment card data security. 12 requirements including encryption, access control, monitoring, and testing.</li>
</ul>

<h4>Risk Management</h4>
<p><strong>Risk = Likelihood × Impact.</strong> Risk assessment identifies threats, vulnerabilities, and the potential impact of exploitation.</p>
<p><strong>Risk responses:</strong></p>
<ul>
  <li><strong>Mitigate/Reduce:</strong> Implement controls to lower risk (most common)</li>
  <li><strong>Transfer:</strong> Shift risk to third party (insurance, SLAs)</li>
  <li><strong>Accept:</strong> Acknowledge risk when cost of mitigation exceeds potential loss</li>
  <li><strong>Avoid:</strong> Eliminate the activity that creates the risk</li>
</ul>
<p><strong>Quantitative analysis:</strong> SLE (Single Loss Expectancy) = Asset Value × Exposure Factor. ALE (Annual Loss Expectancy) = SLE × ARO (Annual Rate of Occurrence).</p>
<p><strong>Qualitative analysis:</strong> Uses scales (High/Medium/Low) and risk matrices rather than dollar values.</p>

<h4>Data Classification &amp; Privacy</h4>
<ul>
  <li><strong>Classifications:</strong> Public → Internal → Confidential → Restricted/Top Secret</li>
  <li><strong>Data states:</strong> At rest (encrypted storage), In transit (TLS/VPN), In use (memory protection)</li>
  <li><strong>Data roles:</strong> Owner (accountable), Custodian (implements controls), Steward (quality/metadata), Processor (handles data on behalf of controller), Controller (determines purpose of processing)</li>
  <li><strong>DLP (Data Loss Prevention):</strong> Monitors and prevents unauthorized data transfers. Network DLP, endpoint DLP, cloud DLP.</li>
</ul>
`
  }
];


// ─────────────── NETWORK+ QUIZ ───────────────
const NET_QUIZ = [
  {
    domain: "Networking Concepts",
    q: "Which layer of the OSI model is responsible for logical addressing and routing?",
    options: ["Layer 2 — Data Link", "Layer 3 — Network", "Layer 4 — Transport", "Layer 5 — Session"],
    correct: 1,
    explanation: "Layer 3 (Network) handles logical addressing (IP addresses) and routing. Layer 2 handles MAC addresses and framing, Layer 4 handles end-to-end communication (TCP/UDP), and Layer 5 manages sessions."
  },
  {
    domain: "Networking Concepts",
    q: "Which port number is used by HTTPS?",
    options: ["80", "8080", "443", "8443"],
    correct: 2,
    explanation: "HTTPS uses port 443. Port 80 is standard HTTP. 8080 and 8443 are common alternative ports for HTTP and HTTPS respectively, but the well-known default for HTTPS is 443."
  },
  {
    domain: "Networking Concepts",
    q: "A /26 subnet mask provides how many usable host addresses per subnet?",
    options: ["30", "62", "126", "254"],
    correct: 1,
    explanation: "A /26 mask leaves 6 host bits. 2^6 = 64 total addresses, minus 2 (network + broadcast) = 62 usable hosts. It also creates 4 subnets from a /24."
  },
  {
    domain: "Networking Concepts",
    q: "What is the correct order of the DHCP lease process?",
    options: ["Discover, Offer, Request, Acknowledge", "Request, Offer, Discover, Acknowledge", "Offer, Discover, Acknowledge, Request", "Discover, Request, Offer, Acknowledge"],
    correct: 0,
    explanation: "DHCP uses the DORA process: Discover (client broadcast) → Offer (server offers IP) → Request (client accepts) → Acknowledge (server confirms). Remember: DORA."
  },
  {
    domain: "Networking Concepts",
    q: "Which protocol uses a three-way handshake to establish connections?",
    options: ["UDP", "ICMP", "TCP", "ARP"],
    correct: 2,
    explanation: "TCP uses SYN → SYN-ACK → ACK to establish a reliable connection. UDP is connectionless with no handshake. ICMP is for diagnostics (ping), and ARP maps IP to MAC addresses."
  },
  {
    domain: "Networking Concepts",
    q: "Which DNS record type is used to map a hostname to an IPv6 address?",
    options: ["A", "AAAA", "CNAME", "MX"],
    correct: 1,
    explanation: "AAAA records map hostnames to IPv6 addresses (128-bit). A records map to IPv4 (32-bit). CNAME creates aliases, and MX specifies mail servers."
  },
  {
    domain: "Networking Concepts",
    q: "Which cloud service model gives you the MOST control over the operating system?",
    options: ["SaaS", "PaaS", "IaaS", "FaaS"],
    correct: 2,
    explanation: "IaaS (Infrastructure as a Service) provides virtual machines where you manage the OS and everything above it. PaaS manages the OS for you, SaaS is fully managed applications, and FaaS is serverless functions."
  },
  {
    domain: "Network Implementation",
    q: "Which routing protocol uses bandwidth as its primary metric and supports areas?",
    options: ["RIP", "EIGRP", "OSPF", "BGP"],
    correct: 2,
    explanation: "OSPF is a link-state protocol that uses cost (based on bandwidth) as its metric and organizes networks into areas for scalability. RIP uses hop count, EIGRP uses composite metric, BGP uses path attributes."
  },
  {
    domain: "Network Implementation",
    q: "What is the maximum data rate of 802.11ac (Wi-Fi 5)?",
    options: ["600 Mbps", "1.3 Gbps", "6.9 Gbps", "9.6 Gbps"],
    correct: 2,
    explanation: "802.11ac (Wi-Fi 5) supports up to 6.9 Gbps on the 5 GHz band with MU-MIMO and 160 MHz channels. 802.11n tops at 600 Mbps, and 802.11ax (Wi-Fi 6) reaches 9.6 Gbps."
  },
  {
    domain: "Network Implementation",
    q: "Which STP port state actively forwards traffic and learns MAC addresses?",
    options: ["Blocking", "Listening", "Learning", "Forwarding"],
    correct: 3,
    explanation: "Forwarding is the state where a port actively sends and receives traffic and learns MAC addresses. Blocking stops all traffic, Listening processes BPDUs, and Learning populates the MAC table but doesn't forward yet."
  },
  {
    domain: "Network Implementation",
    q: "Cat6a cabling supports 10 Gbps at what maximum distance?",
    options: ["55 meters", "100 meters", "300 meters", "500 meters"],
    correct: 1,
    explanation: "Cat6a supports 10 Gbps up to the full 100 meters. Standard Cat6 can do 10 Gbps but only up to 55 meters. For longer runs at 10 Gbps on copper, Cat6a is required."
  },
  {
    domain: "Network Implementation",
    q: "Which technology bonds multiple physical network links into one logical link?",
    options: ["VLAN trunking", "LACP (Link Aggregation)", "Port mirroring", "STP"],
    correct: 1,
    explanation: "LACP (Link Aggregation Control Protocol / 802.3ad) bonds multiple physical links for increased bandwidth and redundancy. VLANs segment networks, port mirroring copies traffic, and STP prevents loops."
  },
  {
    domain: "Network Operations",
    q: "Which SNMP version provides encryption and authentication?",
    options: ["SNMPv1", "SNMPv2c", "SNMPv3", "All versions"],
    correct: 2,
    explanation: "SNMPv3 adds encryption (DES/AES) and strong authentication. v1 and v2c use community strings transmitted in plaintext, making them insecure. Always use SNMPv3 in production."
  },
  {
    domain: "Network Operations",
    q: "What is the mean time to fix a failed component called?",
    options: ["MTBF", "MTTR", "RTO", "RPO"],
    correct: 1,
    explanation: "MTTR (Mean Time To Repair) is the average time to fix a failure. MTBF is time between failures, RTO is max acceptable downtime, and RPO is max acceptable data loss."
  },
  {
    domain: "Network Operations",
    q: "Which backup type copies only data changed since the LAST FULL backup?",
    options: ["Full", "Incremental", "Differential", "Snapshot"],
    correct: 2,
    explanation: "Differential backs up changes since the last full backup, growing larger each day. Incremental only backs up changes since the last backup of any type, so it stays small but needs more files to restore."
  },
  {
    domain: "Network Security",
    q: "Which attack involves an attacker sending fake ARP replies to redirect traffic?",
    options: ["DNS poisoning", "VLAN hopping", "ARP spoofing", "Deauthentication"],
    correct: 2,
    explanation: "ARP spoofing (poisoning) sends fraudulent ARP replies to associate the attacker's MAC with a legitimate IP, enabling man-in-the-middle attacks. Mitigated with Dynamic ARP Inspection (DAI)."
  },
  {
    domain: "Network Security",
    q: "What does 802.1X provide?",
    options: ["Wireless encryption", "Port-based network access control", "VLAN tagging", "Link aggregation"],
    correct: 1,
    explanation: "802.1X is port-based NAC (Network Access Control). Devices must authenticate (via RADIUS) before the switch/AP grants network access. It uses a supplicant → authenticator → authentication server model."
  },
  {
    domain: "Network Security",
    q: "Which type of firewall tracks the state of active connections?",
    options: ["Packet-filtering (stateless)", "Stateful firewall", "Proxy server", "Content filter"],
    correct: 1,
    explanation: "A stateful firewall maintains a state table of all active connections. It can determine if a packet belongs to an established session, making it more secure than stateless packet filtering which examines each packet independently."
  },
  {
    domain: "Network Troubleshooting",
    q: "A user can ping IP addresses but cannot access websites by name. What is the most likely issue?",
    options: ["Default gateway misconfiguration", "DNS resolution failure", "Duplicate IP address", "Incorrect subnet mask"],
    correct: 1,
    explanation: "If IP connectivity works but name resolution fails, it's a DNS issue. Check the configured DNS server address. Default gateway issues would prevent reaching remote IPs entirely."
  },
  {
    domain: "Network Troubleshooting",
    q: "What is the FIRST step in the CompTIA troubleshooting methodology?",
    options: ["Establish a theory", "Test the theory", "Identify the problem", "Document findings"],
    correct: 2,
    explanation: "Step 1 is always to identify the problem by gathering information, questioning users, and identifying symptoms. You can't form a theory without first understanding the symptoms."
  },
  {
    domain: "Network Troubleshooting",
    q: "Which command shows the path packets take to reach a destination, including every hop?",
    options: ["ping", "netstat", "tracert / traceroute", "arp -a"],
    correct: 2,
    explanation: "tracert (Windows) / traceroute (Linux/Mac) shows each router hop between source and destination with response times. Ping only tests reachability, netstat shows connections, and arp shows MAC mappings."
  },
  {
    domain: "Network Troubleshooting",
    q: "On a 2.4 GHz wireless network, which three channels are non-overlapping?",
    options: ["1, 5, 10", "1, 6, 11", "2, 7, 12", "3, 8, 13"],
    correct: 1,
    explanation: "Channels 1, 6, and 11 are the only three non-overlapping channels on the 2.4 GHz band. Using other channel combinations causes adjacent-channel interference."
  },
  {
    domain: "Networking Concepts",
    q: "Which private IP address range belongs to Class A?",
    options: ["172.16.0.0 – 172.31.255.255", "192.168.0.0 – 192.168.255.255", "10.0.0.0 – 10.255.255.255", "169.254.0.0 – 169.254.255.255"],
    correct: 2,
    explanation: "10.0.0.0/8 is the Class A private range. 172.16.0.0/12 is Class B private, 192.168.0.0/16 is Class C private. 169.254.x.x is APIPA (Automatic Private IP Addressing) — assigned when DHCP fails."
  },
  {
    domain: "Network Implementation",
    q: "What color jacket is typically associated with single-mode fiber optic cable?",
    options: ["Orange", "Aqua", "Yellow", "Blue"],
    correct: 2,
    explanation: "Single-mode fiber uses a yellow jacket. Multi-mode fiber is typically orange (OM1/OM2) or aqua (OM3/OM4). Single-mode uses laser light and supports much longer distances."
  },
  {
    domain: "Network Security",
    q: "Which authentication protocol encrypts the ENTIRE payload, not just the password?",
    options: ["RADIUS", "TACACS+", "Kerberos", "LDAP"],
    correct: 1,
    explanation: "TACACS+ encrypts the entire packet payload, providing full confidentiality. RADIUS only encrypts the password field. TACACS+ also separates authentication, authorization, and accounting functions."
  }
];

// ─────────────── SECURITY+ QUIZ ───────────────
const SEC_QUIZ = [
  {
    domain: "General Security Concepts",
    q: "Which security principle ensures that data has not been altered or tampered with?",
    options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
    correct: 1,
    explanation: "Integrity ensures data remains accurate and unchanged. Confidentiality prevents unauthorized access, availability ensures systems are accessible, and non-repudiation prevents denial of actions."
  },
  {
    domain: "General Security Concepts",
    q: "What is the core principle of Zero Trust architecture?",
    options: ["Trust internal users by default", "Never trust, always verify", "Encrypt all data at rest", "Use only cloud services"],
    correct: 1,
    explanation: "Zero Trust's foundation is 'never trust, always verify' — no implicit trust based on network location. Every access request must be authenticated, authorized, and continuously validated."
  },
  {
    domain: "General Security Concepts",
    q: "A security guard at the entrance is an example of which control type?",
    options: ["Technical", "Managerial", "Physical", "Compensating"],
    correct: 2,
    explanation: "A security guard is a physical control — tangible measures that prevent unauthorized physical access. Technical controls use technology (firewalls), managerial use policies, and compensating controls are alternatives."
  },
  {
    domain: "General Security Concepts",
    q: "Which type of security control is designed to identify an attack in progress?",
    options: ["Preventive", "Detective", "Corrective", "Deterrent"],
    correct: 1,
    explanation: "Detective controls identify and alert on security events (IDS, log monitoring, cameras). Preventive stops attacks, corrective fixes damage, and deterrent discourages attacks."
  },
  {
    domain: "Threats & Vulnerabilities",
    q: "A phishing attack targeting a specific executive is called:",
    options: ["Spear phishing", "Whaling", "Vishing", "Smishing"],
    correct: 1,
    explanation: "Whaling specifically targets high-level executives (the 'big fish'). Spear phishing targets specific individuals (but not necessarily executives), vishing uses phone calls, and smishing uses SMS."
  },
  {
    domain: "Threats & Vulnerabilities",
    q: "Which type of malware can spread across a network WITHOUT user interaction?",
    options: ["Trojan", "Worm", "Ransomware", "Logic bomb"],
    correct: 1,
    explanation: "Worms self-replicate and spread without user action by exploiting network vulnerabilities. Trojans disguise as legitimate software (require user to run them), and logic bombs activate on a trigger condition."
  },
  {
    domain: "Threats & Vulnerabilities",
    q: "An attacker inserts ' OR '1'='1 into a login form. This is an example of:",
    options: ["XSS", "CSRF", "SQL injection", "Buffer overflow"],
    correct: 2,
    explanation: "SQL injection manipulates database queries through user input. The ' OR '1'='1 payload makes the WHERE clause always true, potentially bypassing authentication. Mitigate with parameterized queries."
  },
  {
    domain: "Threats & Vulnerabilities",
    q: "Which threat actor is MOST likely to conduct an Advanced Persistent Threat (APT)?",
    options: ["Script kiddie", "Hacktivist", "Nation-state", "Disgruntled employee"],
    correct: 2,
    explanation: "Nation-state actors have the resources, motivation, and sophistication for APTs — long-term, stealthy campaigns targeting specific organizations or governments for espionage or disruption."
  },
  {
    domain: "Threats & Vulnerabilities",
    q: "What type of attack compromises a website frequently visited by target employees?",
    options: ["Phishing", "Watering hole", "Typosquatting", "Pharming"],
    correct: 1,
    explanation: "A watering hole attack compromises a website the target group is known to visit, infecting visitors with malware. It's named after predators waiting at water sources."
  },
  {
    domain: "Security Architecture",
    q: "Which encryption algorithm is the current symmetric encryption standard?",
    options: ["DES", "3DES", "AES", "RSA"],
    correct: 2,
    explanation: "AES (Advanced Encryption Standard) is the current standard for symmetric encryption, using 128, 192, or 256-bit keys. DES and 3DES are deprecated. RSA is asymmetric, not symmetric."
  },
  {
    domain: "Security Architecture",
    q: "In PKI, what is used to check if a certificate has been revoked in real-time?",
    options: ["CRL", "OCSP", "CSR", "CA"],
    correct: 1,
    explanation: "OCSP (Online Certificate Status Protocol) provides real-time certificate validity checks. CRL (Certificate Revocation List) is a published list but can be outdated between publications. CSR is a certificate signing request."
  },
  {
    domain: "Security Architecture",
    q: "Which network zone hosts public-facing servers between external and internal networks?",
    options: ["VLAN", "DMZ", "VPN", "WAN"],
    correct: 1,
    explanation: "The DMZ (Demilitarized Zone) sits between the internet and internal network, hosting public services (web, email, DNS) while protecting the internal network with firewalls on both sides."
  },
  {
    domain: "Security Architecture",
    q: "A digital signature provides which three security properties?",
    options: ["Confidentiality, integrity, availability", "Integrity, authentication, non-repudiation", "Encryption, hashing, salting", "Availability, authentication, accounting"],
    correct: 1,
    explanation: "Digital signatures provide integrity (data unchanged), authentication (verified sender), and non-repudiation (sender can't deny signing). They do NOT provide confidentiality — the message isn't encrypted."
  },
  {
    domain: "Security Architecture",
    q: "In the shared responsibility model, who is responsible for encrypting data stored in a cloud IaaS environment?",
    options: ["The cloud provider", "The customer", "Both equally", "Neither — it's automatic"],
    correct: 1,
    explanation: "In IaaS, the customer is responsible for everything above the hypervisor: OS, applications, data, and encryption. The provider secures the physical infrastructure, network fabric, and hypervisor."
  },
  {
    domain: "Security Operations",
    q: "What is the FIRST phase of incident response?",
    options: ["Detection & Analysis", "Containment", "Preparation", "Eradication"],
    correct: 2,
    explanation: "Preparation comes first — having an IR plan, trained team, tools, and communication procedures in place before an incident occurs. You can't effectively respond without preparation."
  },
  {
    domain: "Security Operations",
    q: "Which type of evidence should be collected FIRST according to the order of volatility?",
    options: ["Hard drive data", "RAM contents", "Network logs", "Backup tapes"],
    correct: 1,
    explanation: "RAM (volatile memory) should be collected first because it's lost when power is removed. Order: CPU registers/cache → RAM → swap/page file → disk → remote logs → archival media."
  },
  {
    domain: "Security Operations",
    q: "A tool that collects logs from multiple sources, correlates events, and generates alerts is a:",
    options: ["IDS", "Firewall", "SIEM", "DLP"],
    correct: 2,
    explanation: "SIEM (Security Information and Event Management) aggregates logs from diverse sources, correlates events using rules, provides dashboards, and generates alerts. IDS monitors network traffic, DLP prevents data leaks."
  },
  {
    domain: "Security Operations",
    q: "What type of penetration test gives the tester NO prior knowledge of the target?",
    options: ["White box", "Gray box", "Black box", "Red box"],
    correct: 2,
    explanation: "Black box testing simulates a real attacker with no prior knowledge. White box provides full information (source code, network diagrams), and gray box gives partial information."
  },
  {
    domain: "Security Operations",
    q: "Which technology automates incident response playbooks to reduce response time?",
    options: ["SIEM", "SOAR", "EDR", "NAC"],
    correct: 1,
    explanation: "SOAR (Security Orchestration, Automation, and Response) automates response playbooks and integrates with multiple security tools. SIEM collects and correlates logs, EDR monitors endpoints, NAC controls network access."
  },
  {
    domain: "Security Program Management",
    q: "Which NIST CSF function focuses on developing safeguards to ensure delivery of critical services?",
    options: ["Identify", "Protect", "Detect", "Respond"],
    correct: 1,
    explanation: "The Protect function develops safeguards to ensure critical services. Identify understands risk context, Detect identifies security events, Respond takes action on detected events, Recover restores capabilities."
  },
  {
    domain: "Security Program Management",
    q: "Which risk response involves purchasing insurance to cover potential losses?",
    options: ["Mitigate", "Transfer", "Accept", "Avoid"],
    correct: 1,
    explanation: "Risk transfer shifts the financial impact to a third party through insurance or contractual agreements (SLAs). Mitigate reduces risk, accept acknowledges it, and avoid eliminates the risky activity."
  },
  {
    domain: "Security Program Management",
    q: "ALE (Annual Loss Expectancy) is calculated as:",
    options: ["Asset Value × Exposure Factor", "SLE × ARO", "MTBF × MTTR", "Threats × Vulnerabilities"],
    correct: 1,
    explanation: "ALE = SLE (Single Loss Expectancy) × ARO (Annual Rate of Occurrence). SLE = Asset Value × Exposure Factor. ALE tells you expected yearly loss, helping justify security investments."
  },
  {
    domain: "Security Program Management",
    q: "Which regulation requires a 72-hour breach notification and applies to EU residents' data?",
    options: ["HIPAA", "PCI DSS", "GDPR", "SOX"],
    correct: 2,
    explanation: "GDPR (General Data Protection Regulation) requires notifying authorities within 72 hours of a data breach and applies to any organization processing EU residents' personal data, regardless of where the org is located."
  },
  {
    domain: "Security Program Management",
    q: "The person who determines the classification level and is ultimately accountable for data is the:",
    options: ["Data custodian", "Data owner", "Data steward", "Data processor"],
    correct: 1,
    explanation: "The data owner is accountable for data classification and access decisions. The custodian implements controls (IT), the steward manages quality/metadata, and the processor handles data on behalf of the controller."
  },
  {
    domain: "Threats & Vulnerabilities",
    q: "Which type of malware hides at the OS or firmware level and is very difficult to detect?",
    options: ["Ransomware", "Rootkit", "Adware", "Worm"],
    correct: 1,
    explanation: "Rootkits embed themselves deep in the OS kernel or firmware, hiding their presence from standard detection tools. They may survive OS reinstallation if in firmware. Full system reimaging or hardware replacement may be needed."
  }
];

// ─────────────── FLASHCARDS ───────────────
const NET_FLASHCARDS = [
  { term: "OSI Layer 3", def: "Network Layer — handles logical addressing (IP) and routing. Devices: routers. PDU: packet." },
  { term: "TCP Three-Way Handshake", def: "SYN → SYN-ACK → ACK. Establishes a reliable, connection-oriented session before data transfer." },
  { term: "Port 443", def: "HTTPS — secure web traffic encrypted with TLS/SSL." },
  { term: "DHCP DORA", def: "Discover → Offer → Request → Acknowledge. The four-step process for dynamically assigning IP addresses." },
  { term: "CIDR /24", def: "Subnet mask 255.255.255.0. Provides 254 usable host addresses in one subnet." },
  { term: "OSPF", def: "Open Shortest Path First — link-state routing protocol. Uses cost (bandwidth) metric, supports areas. AD: 110." },
  { term: "802.1Q", def: "VLAN trunking protocol. Tags Ethernet frames with VLAN IDs so a single link can carry multiple VLANs." },
  { term: "STP", def: "Spanning Tree Protocol (802.1D). Prevents Layer 2 switching loops by blocking redundant paths. Elects a root bridge." },
  { term: "Single-Mode Fiber", def: "Small core, laser light, long distance (km+). Yellow jacket. Used for WAN and backbone links." },
  { term: "SNMP", def: "Simple Network Management Protocol. Monitors/manages devices. v3 adds encryption + auth. Uses OIDs in a MIB. Ports 161/162." },
  { term: "MTTR vs MTBF", def: "MTTR = Mean Time To Repair (lower is better). MTBF = Mean Time Between Failures (higher is better)." },
  { term: "ARP Spoofing", def: "Attacker sends fake ARP replies to associate their MAC with a legitimate IP, enabling MITM. Mitigate: Dynamic ARP Inspection." },
  { term: "802.1X", def: "Port-based NAC. Supplicant → Authenticator (switch/AP) → Authentication Server (RADIUS). Devices must authenticate before network access." },
  { term: "RADIUS vs TACACS+", def: "RADIUS: encrypts password only, ports 1812/1813, network access. TACACS+: encrypts entire payload, port 49, device admin." },
  { term: "traceroute / tracert", def: "Shows the path packets take to a destination, listing each router hop and latency. Uses TTL expiry to map the route." },
  { term: "NAT vs PAT", def: "NAT maps private IPs to public IPs (1:1 or pool). PAT maps many private IPs to one public IP using different port numbers." },
  { term: "IPv6 Link-Local", def: "fe80::/10 prefix. Auto-configured on every IPv6 interface. Not routable — only valid on the local link/segment." },
  { term: "APIPA", def: "169.254.x.x — Automatic Private IP Addressing. Assigned when a DHCP server can't be reached. Local communication only." },
  { term: "Channels 1, 6, 11", def: "The only three non-overlapping channels on the 2.4 GHz Wi-Fi band. Using others causes adjacent-channel interference." },
  { term: "BGP", def: "Border Gateway Protocol — the 'protocol of the Internet.' Path-vector, routes between autonomous systems. AD: 20 (external)." },
];

const SEC_FLASHCARDS = [
  { term: "CIA Triad", def: "Confidentiality (prevent unauthorized access), Integrity (prevent unauthorized changes), Availability (ensure access when needed)." },
  { term: "Zero Trust", def: "'Never trust, always verify.' No implicit trust based on location. Continuous validation, least privilege, microsegmentation." },
  { term: "Non-repudiation", def: "Prevents denial of an action. Digital signatures provide non-repudiation — only the signer's private key could produce the signature." },
  { term: "AES", def: "Advanced Encryption Standard — symmetric encryption. 128/192/256-bit keys. Current standard. Fast, secure." },
  { term: "RSA", def: "Asymmetric encryption algorithm. Uses key pairs (public + private). Common for digital signatures and key exchange. Slower than symmetric." },
  { term: "Hashing vs Encryption", def: "Hashing is one-way (can't reverse). Encryption is two-way (decrypt with key). Hashing verifies integrity; encryption ensures confidentiality." },
  { term: "Phishing / Spear / Whaling", def: "Phishing: mass fraudulent emails. Spear phishing: targeted at specific person. Whaling: targeted at executives." },
  { term: "SQL Injection", def: "Inserting malicious SQL into input fields to manipulate databases. Mitigate with parameterized queries and input validation." },
  { term: "Ransomware", def: "Malware that encrypts victim's files, demands payment for decryption key. Double extortion: also exfiltrates data." },
  { term: "APT", def: "Advanced Persistent Threat — long-term, stealthy attack, usually by nation-state actors. Goal: espionage or disruption." },
  { term: "DMZ", def: "Demilitarized Zone — network segment between external and internal networks hosting public-facing services. Firewalls on both sides." },
  { term: "SIEM", def: "Security Information & Event Management — aggregates logs, correlates events, dashboards, alerts. Examples: Splunk, Sentinel." },
  { term: "Incident Response Steps", def: "Preparation → Detection & Analysis → Containment → Eradication → Recovery → Lessons Learned." },
  { term: "Order of Volatility", def: "Collect most volatile first: CPU registers → RAM → swap → disk → remote logs → archival. RAM is lost when power is removed." },
  { term: "Chain of Custody", def: "Documentation tracking who handled evidence, when, and how. Essential for legal admissibility in court." },
  { term: "NIST CSF Functions", def: "Identify → Protect → Detect → Respond → Recover. Framework for organizing cybersecurity activities." },
  { term: "Risk = Likelihood × Impact", def: "Fundamental risk formula. ALE = SLE × ARO. SLE = Asset Value × Exposure Factor." },
  { term: "GDPR", def: "EU General Data Protection Regulation. 72-hour breach notification, right to erasure, data portability. Applies to EU residents' data globally." },
  { term: "Shared Responsibility Model", def: "Cloud provider secures infrastructure. Customer secures data, configurations, access. Boundary depends on model (IaaS/PaaS/SaaS)." },
  { term: "SOAR", def: "Security Orchestration, Automation, and Response. Automates incident response playbooks. Integrates with SIEM and other tools." },
];
