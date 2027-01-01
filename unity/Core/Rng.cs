namespace Rimewall.Core
{
    // One generator per match keeps simulation draws independent of other matches and visual effects.
    public sealed class Rng
    {
        private uint state = 1u;

        public void Seed(uint seed)
        {
            state = seed == 0u ? 1u : seed;
        }

        public double Next()
        {
            // The web game's mulberry32 uses Math.imul and unsigned shifts on 32-bit words.
            unchecked
            {
                state += 0x6D2B79F5u;
                uint mixed = (state ^ (state >> 15)) * (1u | state);
                mixed = (mixed + (mixed ^ (mixed >> 7)) * (61u | mixed)) ^ mixed;
                return (mixed ^ (mixed >> 14)) / 4294967296.0;
            }
        }
    }
}
