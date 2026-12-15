using System.IO;
using Newtonsoft.Json.Linq;
using NUnit.Framework;

namespace Rimewall.Core.Tests;

public class ManifestTests
{
    [Test]
    public void ExportedManifestHasExpectedContentCounts()
    {
        var path = Path.Combine(SpecPaths.Root, "manifest.json");
        var manifest = JObject.Parse(File.ReadAllText(path));
        var counts = manifest["counts"]?.ToObject<SpecCounts>()
            ?? throw new InvalidDataException($"Missing counts in {path}.");

        Assert.Multiple(() =>
        {
            Assert.That(counts.Synergy, Is.EqualTo(612), "synergy towers");
            Assert.That(counts.Sends, Is.EqualTo(45), "sends");
            Assert.That(counts.Waves, Is.EqualTo(25), "waves");
            Assert.That(counts.Reactions, Is.EqualTo(153), "reactions");
        });
    }
}
