namespace Rimewall.Core
{
    public sealed class SpecCounts
    {
        public int Synergy { get; }
        public int Sends { get; }
        public int Waves { get; }
        public int Reactions { get; }

        public SpecCounts(int synergy, int sends, int waves, int reactions)
        {
            Synergy = synergy;
            Sends = sends;
            Waves = waves;
            Reactions = reactions;
        }
    }
}
