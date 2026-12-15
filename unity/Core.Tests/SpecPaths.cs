using System.IO;

namespace Rimewall.Core.Tests;

internal static class SpecPaths
{
    public static string Root
    {
        get
        {
            var assemblyDirectory = new FileInfo(typeof(SpecPaths).Assembly.Location).Directory!;
            for (DirectoryInfo? parent = assemblyDirectory; parent != null; parent = parent.Parent)
            {
                var spec = Path.Combine(parent.FullName, "unity", "spec");
                if (File.Exists(Path.Combine(spec, "manifest.json")))
                {
                    return spec;
                }
            }

            throw new DirectoryNotFoundException($"Could not find unity/spec/manifest.json above {assemblyDirectory.FullName}.");
        }
    }
}
