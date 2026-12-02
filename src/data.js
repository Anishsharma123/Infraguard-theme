export const servers = [
  {
    id: 1,
    name: 'DC03',
    fqdn: 'dc03.contoso.com',
    ip: '192.168.100.10',
    type: 'Domain Controller',
    environment: 'On-Premises',
    status: 'Online',
  },
];

export const metrics = {
  cpu: 2,
  memory: 66.97,
  disk: 23.97,
  lastCollected: '11/25/2026, 4:40:23 PM',
};

export const incidents = Array.from({ length: 17 }, (_, i) => ({
  id: i + 1,
  title: i === 16 ? 'Privileged Group Membership Change' : 'Special Privileges Assigned',
  rule: i === 16 ? 'RULE-007' : 'RULE-003',
  host: 'dc03.contoso.com',
  severity: i === 16 ? 'High' : 'Low',
  risk: i === 16 ? 72 : 30,
  occurrences: i === 0 ? 1 : 3,
  status: 'Open',
}));

export const adSummary = {
  domain: 'contoso.com',
  controller: 'DC03.contoso.com',
  ip: '192.168.100.10',
  lastSync: '11/24/2026, 11:38:20 PM',
  users: 11,
  groups: 52,
  ous: 7,
  gpos: 13,
  computers: 3,
  controllers: 1,
};

export const adTree = {
  name: 'contoso.com',
  type: 'Domain',
  count: 5,
  children: [
    { name: 'Domain Controllers', type: 'Organizational Unit', count: 0 },
    { name: 'Workstations', type: 'Organizational Unit', count: 0 },
    {
      name: 'Departments',
      type: 'Organizational Unit',
      count: 2,
      children: [
        { name: 'Finance', type: 'Organizational Unit', count: 0 },
        { name: 'IT Operations', type: 'Organizational Unit', count: 0 },
      ],
    },
    { name: 'Groups', type: 'Organizational Unit', count: 0 },
    { name: 'InfraGuard-Test', type: 'Organizational Unit', count: 0 },
  ],
};
