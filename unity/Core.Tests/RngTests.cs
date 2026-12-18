using System.IO;
using System.Linq;
using Newtonsoft.Json.Linq;
using NUnit.Framework;

namespace Rimewall.Core.Tests;

public class RngTests
{
    [TestCase(1u)]
    [TestCase(7u)]
    [TestCase(12345u)]
    [TestCase(uint.MaxValue)]
    public void SeedReproducesWebSequenceExactly(uint seed)
    {
        var rng = new Rng();
        rng.Seed(seed);
        AssertGoldenSequence(rng, seed);
    }

    [Test]
    public void ZeroSeedRestartsTheDefaultSequence()
    {
        var rng = new Rng();
        AssertGoldenSequence(rng, 1u);
        rng.Seed(0u);
        AssertGoldenSequence(rng, 1u);
    }

    [Test]
    public void AnotherMatchCanReseedAndDrawIndependently()
    {
        var expected = ReadGoldenSequence(7u);
        var first = new Rng();
        first.Seed(7u);
        Assert.That(first.Next(), Is.EqualTo(expected[0]).Within(0d));

        var second = new Rng();
        second.Seed(uint.MaxValue);
        second.Next();
        Assert.That(first.Next(), Is.EqualTo(expected[1]).Within(0d));
    }

    private static void AssertGoldenSequence(Rng rng, uint seed)
    {
        var expected = ReadGoldenSequence(seed);
        for (int i = 0; i < expected.Length; i++)
        {
            Assert.That(rng.Next(), Is.EqualTo(expected[i]).Within(0d), $"Seed {seed}, draw {i + 1}");
        }
    }

    private static double[] ReadGoldenSequence(uint seed)
    {
        var path = Path.Combine(SpecPaths.Root, "golden", "rng.json");
        var sequences = JArray.Parse(File.ReadAllText(path));
        var sequence = sequences.Single(item => item.Value<uint>("seed") == seed);
        var expected = sequence["first20"]!.Values<double>().ToArray();
        Assert.That(expected, Has.Length.EqualTo(20), $"Reference draws for seed {seed}");
        return expected;
    }
}
