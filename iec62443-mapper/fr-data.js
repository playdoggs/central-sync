// IEC 62443 Foundational Requirements with detailed explanations and knowledge checks
const FRsDetailed = [
  {
    id: 'FR1',
    title: 'Authentication & Identity',
    shortDesc: 'Verify identity of users, software processes, and devices before granting access.',
    sections: [
      {
        title: 'What is Authentication?',
        content: 'Authentication verifies that someone or something is who they claim to be. In IEC 62443, this applies to three distinct entities: users (engineers, operators), software processes (applications, daemons), and devices (PLCs, HMIs, sensors). Each must provide proof of identity before gaining access to critical resources.'
      },
      {
        title: 'Multi-Factor Authentication (MFA)',
        content: 'MFA requires two or more verification methods: something you know (password), something you have (token/phone), or something you are (biometric). In OT environments, MFA is mandatory for privileged access—remote vendor logins, engineering stations, and administrative functions.'
      },
      {
        title: 'Device & Process Identity',
        content: 'Every device and process needs unique, non-shared credentials. Default passwords must be changed immediately. Use certificate-based authentication (PKI/X.509) for device-to-device communication, especially across conduits. Legacy OT protocols (Modbus, DNP3) often lack built-in auth—add gateways or encrypted tunnels to compensate.'
      }
    ],
    quiz: {
      question: 'What are the three types of identity that must be authenticated in an IACS?',
      options: [
        { text: 'Users, devices, and software processes', correct: true },
        { text: 'Admin accounts, user accounts, and system accounts', correct: false },
        { text: 'Engineers, operators, and supervisors', correct: false },
        { text: 'PLCs, HMIs, and sensors only', correct: false }
      ],
      feedback: 'FR1 requires authenticating users (including operators and engineers), devices (PLCs, HMIs, sensors, etc.), and software processes (running applications and daemons).'
    }
  },
  {
    id: 'FR2',
    title: 'Use Control',
    shortDesc: 'Enforce least privilege. Users and processes get only the access they need.',
    sections: [
      {
        title: 'Principle of Least Privilege',
        content: 'Every user, process, and device should have the minimum permissions necessary to do their job. An operator does not need to modify PLC code. A vendor does not need access to the supervisory network. Apply this principle consistently across all zones and conduits.'
      },
      {
        title: 'Role-Based Access Control (RBAC)',
        content: 'Define roles based on job function: operator, engineer, admin, vendor, auditor. Assign each role a specific set of permissions. When staff change roles, revoke old permissions immediately. RBAC simplifies auditing—you can demonstrate who has what access and justify each grant.'
      },
      {
        title: 'Separation of Duties',
        content: 'Critical functions should not be performed by one person. Code review should be separate from code approval. Control logic changes should require two engineers. This mitigates the risk of a single compromised account causing catastrophic damage.'
      }
    ],
    quiz: {
      question: 'An operator working the day shift only needs to view HMI screens and acknowledge alarms. What access should you grant?',
      options: [
        { text: 'View-only access to HMI, alarm acknowledgment, no engineering/admin functions', correct: true },
        { text: 'Full HMI access including configuration editing', correct: false },
        { text: 'Admin access to all systems for flexibility', correct: false },
        { text: 'Read access to any zone they request', correct: false }
      ],
      feedback: 'Least privilege means granting only what is needed for the specific role. Operators should not modify configurations, and certainly not touch engineering or admin functions.'
    }
  },
  {
    id: 'FR3',
    title: 'System Integrity',
    shortDesc: 'Detect and prevent unauthorized changes to the IACS.',
    sections: [
      {
        title: 'What is Integrity?',
        content: 'Integrity means that code, configuration, and data are not maliciously or accidentally modified. This applies to bootloader, OS, application code, PLC firmware, configuration files, and settings. If integrity is compromised, you cannot trust that the system will behave as designed.'
      },
      {
        title: 'Application Whitelisting',
        content: 'On engineering workstations and critical servers, only allow known-good binaries to run. Maintain a cryptographic hash of each approved executable. Any unauthorized tool—even if it looks legitimate—is blocked. This is highly effective against malware and unauthorized utilities.'
      },
      {
        title: 'Integrity Monitoring & Secure Boot',
        content: 'Deploy file integrity monitoring (FIM) to watch config files and binaries. Use cryptographic checksums to detect any change. On embedded devices, enable secure boot so only signed firmware loads. For legacy devices without secure boot, use physical seals and tamper-evident methods as a last resort.'
      }
    ],
    quiz: {
      question: 'An engineer patches a PLC without recording the change or verifying the firmware signature. Why is this a problem?',
      options: [
        { text: 'You have no record of what changed, and you cannot verify the patch is authentic', correct: true },
        { text: 'The patch will definitely break the system', correct: false },
        { text: 'Only old firmware is secure', correct: false },
        { text: 'PLC firmware never needs to be patched', correct: false }
      ],
      feedback: 'Integrity requires both recording changes (audit trail) and verifying authenticity (cryptographic signatures). Without these, you cannot trust the firmware or prove compliance.'
    }
  },
  {
    id: 'FR4',
    title: 'Data Confidentiality',
    shortDesc: 'Protect sensitive data in transit and at rest.',
    sections: [
      {
        title: 'Encryption in Transit',
        content: 'Data crossing a conduit or traveling over an untrusted network must be encrypted. Use TLS/SSL for TCP traffic, DTLS for UDP. For OT protocols that do not natively support encryption (Modbus, DNP3), use encrypted tunnels (IPsec, SSH port forwarding) to wrap the traffic.'
      },
      {
        title: 'Encryption at Rest',
        content: 'Sensitive data stored on servers, historians, engineering workstations, and external backups should be encrypted. This includes database backups, configuration files with credentials, and archived logs. Use AES-256 or equivalent. Manage encryption keys securely with a key management system (KMS).'
      },
      {
        title: 'Data Classification & Network Segmentation',
        content: 'Not all data needs the same protection level. Classify data by sensitivity (public, internal, confidential, restricted). Place highly confidential systems in more isolated zones with tighter conduit controls. This reduces the scope of encryption required and simplifies compliance.'
      }
    ],
    quiz: {
      question: 'A Modbus/TCP historian sits in your IDMZ and stores process trends. How should you protect this data?',
      options: [
        { text: 'Encrypt data at rest (backup) and use TLS or IPsec tunnel for all Modbus traffic', correct: true },
        { text: 'Modbus is an old protocol so encryption is not necessary', correct: false },
        { text: 'Only encrypt if the data is marked confidential', correct: false },
        { text: 'Rely on physical security of the data center', correct: false }
      ],
      feedback: 'Legacy protocols like Modbus must be wrapped in encryption layers (TLS, IPsec). Data at rest (backups, archives) also requires encryption to meet FR4 requirements.'
    }
  },
  {
    id: 'FR5',
    title: 'Restricted Data Flow',
    shortDesc: 'Control and monitor data flow between zones and conduits.',
    sections: [
      {
        title: 'Zone & Conduit Architecture',
        content: 'Divide your OT network into security zones based on trust and function. A conduit is the controlled link between zones. Use firewalls at conduit boundaries to enforce rules: default deny, allow only known-good traffic patterns. Consider unidirectional gateways (data diodes) for critical connections where information flows only one way.'
      },
      {
        title: 'Firewall Rules & Monitoring',
        content: 'Document every allowed data flow: source, destination, port, protocol. Enable logging and alerting on rule violations. For example: "Supervisory zone initiates to Control zone on TCP/502 (Modbus)". Anything else is suspicious and should trigger an alert. Regularly audit rules to remove obsolete flows.'
      },
      {
        title: 'Defense in Depth',
        content: 'Assume a conduit firewall can be bypassed. Layer multiple controls: network segmentation, host-level firewalls, application-level gateways, and intrusion detection at the conduit. This ensures that even if one layer fails, others remain in place.'
      }
    ],
    quiz: {
      question: 'An engineer requests that the IDMZ firewall allow unrestricted access from Engineering to the Control zone for "flexibility". What should you do?',
      options: [
        { text: 'Deny the request; define specific ports, protocols, and times needed. Log all access.', correct: true },
        { text: 'Grant it—engineers need flexibility to do their jobs', correct: false },
        { text: 'Allow it only during business hours', correct: false },
        { text: 'Allow any access since they are internal engineers', correct: false }
      ],
      feedback: 'FR5 requires restricted, monitored data flows. Unrestricted access violates the principle of least privilege and defeats the purpose of zones and conduits. Define minimal necessary rules and log access.'
    }
  },
  {
    id: 'FR6',
    title: 'Timely Response to Events',
    shortDesc: 'Detect, log, and respond to security events.',
    sections: [
      {
        title: 'Event Detection & Logging',
        content: 'Every significant system event must be recorded: failed login attempts, access denied, configuration changes, anomalous traffic, power events. Include timestamp, source, action, and result. Send logs to a central SIEM or syslog server where they are immutable (write-once storage) and retained per policy (typically 1-3 years for OT).'
      },
      {
        title: 'Alerting & Incident Response',
        content: 'Define alert thresholds for critical events: multiple failed logins, unauthorized access attempts, suspicious outbound connections, firmware changes. Assign alert severity (critical, high, medium, low). Create incident response playbooks that specify who to notify, what investigation steps to take, and how to contain/recover.'
      },
      {
        title: 'Forensics & Audit Trail',
        content: 'Logs must be tamper-proof and archived for later forensic analysis. Use cryptographic signing (HMAC) to detect log tampering. Maintain audit trails of who accessed what systems and when. This is critical for post-incident investigations and compliance audits.'
      }
    ],
    quiz: {
      question: 'You notice 15 failed SSH login attempts to an engineering workstation in 2 minutes, then one success. What should happen?',
      options: [
        { text: 'Alert immediately, investigate who logged in and what commands were run, review historical logs', correct: true },
        { text: 'Reset the password and move on—it is probably just a typo', correct: false },
        { text: 'Only alert if it is a weekend or after hours', correct: false },
        { text: 'Log it but do not investigate unless multiple systems are affected', correct: false }
      ],
      feedback: 'This is a classic brute-force pattern followed by successful access. FR6 requires immediate detection, investigation, and response. Check command history, review logs from that session, and determine if any unauthorized changes were made.'
    }
  },
  {
    id: 'FR7',
    title: 'Resource Availability',
    shortDesc: 'Ensure IACS remains available and resilient.',
    sections: [
      {
        title: 'Availability Over Confidentiality in OT',
        content: 'In IT, confidentiality is paramount. In OT, availability matters most. A production system down for 1 hour costs more than a confidentiality breach that goes unnoticed. This does not mean confidentiality is ignored—both are required. But design decisions should prioritize keeping systems running.'
      },
      {
        title: 'Redundancy & Resilience',
        content: 'Deploy redundant devices, networks, and power supplies. Use automatic failover: if the primary HMI fails, a standby HMI takes over. If the primary historian is unavailable, data is buffered locally and synced later. Design for single-point-of-failure analysis—every critical component should have a backup.'
      },
      {
        title: 'Backups & Recovery',
        content: 'Take regular, offline backups of all critical configurations (PLCs, HMIs, historians, databases). Store backups in a separate location. Test restoration quarterly—a backup that has never been tested is useless. Document recovery time objectives (RTO) and recovery point objectives (RPO) for each system. Practice disaster recovery drills.'
      }
    ],
    quiz: {
      question: 'Your backup strategy is: daily backups to a NAS on the same network as the production historian. Is this sufficient?',
      options: [
        { text: 'No. Backups should be offline, in a separate location, and regularly tested for restoration', correct: true },
        { text: 'Yes, daily backups are sufficient', correct: false },
        { text: 'Yes, if the NAS is in the same security zone', correct: false },
        { text: 'Only if the backups are encrypted', correct: false }
      ],
      feedback: 'FR7 requires offline, geographically separated backups that are tested regularly. On-network backups can be compromised by the same attack that cripples production. Testing proves the backup is valid and recovery is actually possible.'
    }
  }
];
