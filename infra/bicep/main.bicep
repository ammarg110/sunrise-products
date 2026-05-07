targetScope = 'resourceGroup'

@description('Location for all resources')
param location string = resourceGroup().location

@description('Prefix for resource names')
param prefix string = 'sunrise'

resource acr 'Microsoft.ContainerRegistry/registries@2023-07-01' = {
  name: '${prefix}acr'
  location: location
  sku: {
    name: 'Standard'
  }
  properties: {
    adminUserEnabled: false
  }
}

resource sb 'Microsoft.ServiceBus/namespaces@2024-01-01' = {
  name: '${prefix}-sb'
  location: location
  sku: {
    name: 'Standard'
    tier: 'Standard'
  }
}

resource sbTopic 'Microsoft.ServiceBus/namespaces/topics@2024-01-01' = {
  name: '${sb.name}/commerce-events'
  properties: {}
}

resource sbOrderSub 'Microsoft.ServiceBus/namespaces/topics/subscriptions@2024-01-01' = {
  name: '${sb.name}/commerce-events/order-processing'
  properties: {}
}

resource sbPaymentSub 'Microsoft.ServiceBus/namespaces/topics/subscriptions@2024-01-01' = {
  name: '${sb.name}/commerce-events/payment-processing'
  properties: {}
}

resource sbInventorySub 'Microsoft.ServiceBus/namespaces/topics/subscriptions@2024-01-01' = {
  name: '${sb.name}/commerce-events/inventory-monitoring'
  properties: {}
}

resource appInsights 'Microsoft.Insights/components@2020-02-02' = {
  name: '${prefix}-appi'
  location: location
  kind: 'web'
  properties: {
    Application_Type: 'web'
  }
}
