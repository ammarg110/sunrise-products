# Sunrise Products Commerce Platform

Sunrise Products is an Azure-hosted, microservices-based, API-driven commerce platform inspired by specialty packaging storefronts such as The Cake Case Company. It is designed for mobile-friendly customer shopping, partner ordering, social sign-in, Azure-native deployment, and asynchronous event-driven processing.

## Stack

- Front end: Angular 21 standalone application
- APIs: ASP.NET Core 8 microservices
- Auth: Microsoft Entra External ID (JWT/OIDC/OAuth2) with Google, Facebook, Microsoft accounts, and external partner federation
- Data: Azure SQL Database per service
- Messaging: Azure Service Bus topics/queues and Event Grid-ready abstraction
- Background processing: Azure Functions (.NET isolated worker)
- Container platform: Azure Kubernetes Service (AKS)
- API facade: Azure API Management
- CI/CD: Azure DevOps
- Observability: Application Insights / OpenTelemetry-ready hooks

## Repository layout

- `src/BuildingBlocks` shared libraries
- `src/Services` microservices
- `src/Functions` Azure Functions background/event handlers
- `src/Web/sunrise-products-web` Angular storefront
- `infra/` infrastructure, Kubernetes, APIM, and pipeline assets
- `docs/` architecture, sequence flows, and setup guidance

## Included microservices

1. UserManagementService
2. ProductService
3. CatalogService
4. InventoryService
5. CartService
6. OrderService
7. ShippingService
8. PaymentService

## Event-driven flows

- `order.created`
- `payment.authorized`
- `inventory.reserved`
- `shipping.requested`
- `shipment.dispatched`
- `cart.checkedout`

Azure Function workers subscribe to Service Bus subscriptions and trigger downstream reactions, such as shipping creation, email notification placeholders, and inventory compensation.

## Important notes

This repository is a production-oriented starter implementation and deployment scaffold, not a finished commercial product. It is intentionally structured so you can:
- open it in Visual Studio / VS Code,
- connect it to your Azure tenant,
- create Azure SQL databases per service,
- plug in real payment/shipping providers,
- and deploy to AKS with Azure DevOps.

Because secrets, Entra tenant IDs, domain names, certificates, and payment gateway credentials are environment-specific, those values are left as variables/placeholders.

## Local development

### Prerequisites

- .NET 8 SDK
- Node.js 22+
- Angular CLI 21+
- Docker Desktop or compatible container runtime
- Azure Functions Core Tools v4
- SQL Server / Azure SQL access
- Azure Service Bus namespace

### Suggested local startup order

1. Start SQL databases or point to Azure SQL
2. Start Service Bus emulator/namespace configuration
3. Run the eight microservices
4. Run Azure Functions
5. Run Angular app
6. Configure APIM or local reverse proxy if desired

## Configuration

See:
- `docs/setup-guide.md`
- `infra/devops/azure-pipelines.yml`
- `infra/k8s/`
- `infra/apim/`

## Security

- JWT bearer auth validation in every service
- role/policy-based authorization hooks
- APIM subscription / JWT validation policy examples
- Azure Key Vault references expected in deployment stage
- CORS locked down by environment variables

## Next recommended steps

1. Create Entra External ID / federation providers
2. Create Azure SQL DBs and users
3. Create Service Bus topics/subscriptions
4. Push repo to Azure DevOps
5. Create variable groups / Key Vault integration
6. Deploy AKS baseline and APIM
7. Run pipeline
