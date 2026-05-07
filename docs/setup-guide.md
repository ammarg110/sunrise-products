# Setup Guide

## 1. Microsoft Entra External ID / federation

Configure:
- Google federation
- Facebook federation
- Microsoft account support
- external partner federation via OIDC or SAML/WS-Fed

Create application registrations / APIs:
- Angular SPA client
- APIM backend/client if needed
- eight protected APIs or a shared audience strategy

Expose scopes such as:
- `api.access`
- `orders.read`
- `orders.write`
- `catalog.read`
- `inventory.manage`

## 2. Azure SQL

Create one database per service:
- SunriseUserDb
- SunriseProductDb
- SunriseCatalogDb
- SunriseInventoryDb
- SunriseCartDb
- SunriseOrderDb
- SunriseShippingDb
- SunrisePaymentDb

## 3. Azure Service Bus

Create:
- topic: `commerce-events`
- subscriptions:
  - `order-processing`
  - `payment-processing`
  - `inventory-monitoring`

## 4. AKS and networking

- Deploy AKS baseline
- Connect ACR to AKS
- Choose AGIC or Gateway API / ingress strategy
- Configure private networking if enterprise security requires it

## 5. APIM

Publish services behind APIM and import OpenAPI from each service's swagger endpoint.

## 6. Azure DevOps

Create:
- repo
- service connections (ACR, AKS, Azure subscription)
- variable groups or Key Vault references
- environments

## 7. Mobile friendliness

The Angular storefront is responsive by default and intended for Android and iPhone browsers. For app-store style mobile packaging later, wrap with .NET MAUI Hybrid or Capacitor.
