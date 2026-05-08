# @frierensz_/n8n-nodes-coolify

![Coolify Logo](https://raw.githubusercontent.com/coollabsio/coolify/main/public/coolify-transparent.png)

A community node for n8n to interact with the **Coolify** API. Manage your self-hosted infrastructure, deployments, and services directly from your n8n workflows.

## Features

This node covers almost all core resources of the Coolify API, allowing for full automation of your infrastructure.

### **Operations Supported**

- **🚀 Applications**: 
  - List, Get, and Delete applications.
  - Lifecycle: Start, Stop, Restart, and Trigger Deployments.
  - Logs: Retrieve application logs.
  - Config: Manage Environment Variables (List, Create, Update, Delete).
- **🖥️ Servers**: 
  - List, Get, **Create**, **Update**, and Delete servers.
  - Management: Validate SSH connection, Get resource usage, and List domains.
- **📁 Projects**: 
  - List, Get, **Create**, **Update**, and Delete projects.
  - Environments: Get details for specific project environments.
- **💾 Databases**: 
  - **Create** new databases (PostgreSQL, Redis, MySQL, MariaDB, MongoDB, etc.).
  - List, Get, and Delete databases.
  - Lifecycle: Start, Stop, and Restart.
- **🛠️ Services (1-Click Apps)**:
  - **Create** new services (e.g., Plausible, Umami, etc.) automatically.
  - List, Get, and Delete services.
  - Lifecycle: Start, Stop, Restart, and Manage Envs.
- **👥 Teams**: 
  - List all teams and members.
  - Get details of the current team.
- **📜 Deployments**: 
  - List and Get deployment status and history.

## Installation

### For n8n Cloud or Docker users

1. Go to **Settings** > **Community Nodes**.
2. Click on **Install a community node**.
3. Enter `@frierensz_/n8n-nodes-coolify`.
4. Click **Install**.

### Manual Installation (VPS)

If you are running n8n on your own VPS, go to your n8n installation directory and run:

```bash
npm install @frierensz_/n8n-nodes-coolify
```

## Credentials

To use this node, you need an **API Token** from your Coolify instance:
1. Log in to your Coolify dashboard.
2. Go to **Keys & Tokens** > **API Tokens**.
3. Create a new token and copy it.
4. In n8n, create a new **Coolify API** credential and paste the token and your instance URL.

## Documentation
For more information about the API, visit the [Coolify API Documentation](https://api.coolify.io).

## License
[MIT](LICENSE)
