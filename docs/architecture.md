# Architecture Summary

## Core idea

Sunrise Products is a reactive, event-driven commerce platform with:
- synchronous APIs for customer interactions,
- asynchronous messaging for fulfillment workflows,
- independently deployable microservices,
- and API Management at the edge.

## Main user journeys

1. Customer browses categories and products
2. Customer signs in with Entra External ID and a social / federated account
3. Customer adds items to cart
4. Customer places order
5. Payment service authorizes payment
6. Order-created event goes to Service Bus
7. Azure Functions coordinate background actions
8. Shipping and notifications proceed asynchronously

## Why this design

- keeps frontend fast,
- isolates bounded contexts,
- allows individual scaling,
- supports partner and consumer identities,
- and fits Azure-native operations.
