using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Sunrise.BuildingBlocks.App;

var host = new HostBuilder()
    .ConfigureFunctionsWorkerDefaults()
    .ConfigureServices((context, services) =>
    {
        services.Configure<ServiceBusOptions>(context.Configuration.GetSection(ServiceBusOptions.SectionName));
        services.AddHttpClient();
    })
    .Build();

host.Run();
