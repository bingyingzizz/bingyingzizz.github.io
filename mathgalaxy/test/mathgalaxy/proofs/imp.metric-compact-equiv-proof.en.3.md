# imp.metric-compact-equiv-proof · implication · draft translation

**Sequential compactness is equivalent to completeness and total boundedness.** If $X$ is sequentially compact, every sequence has a convergent subsequence which is also Cauchy, so `prop.totally-bounded-subsequence` gives total boundedness. For an arbitrary Cauchy sequence, sequential compactness supplies a convergent subsequence; by `prop.cauchy-subsequence-limit` the entire sequence converges to the same point, so $X$ is complete. Conversely, total boundedness ensures that each sequence has a Cauchy subsequence and completeness ensures convergence of the subsequence in $X$, which is precisely `def.sequentially-compact`.

> continued in proofs/imp.metric-compact-equiv-proof.en.4.md
