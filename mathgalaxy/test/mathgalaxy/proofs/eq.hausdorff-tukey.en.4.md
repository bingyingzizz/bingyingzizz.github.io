# eq.hausdorff-tukey · equivalence · draft translation

1. **$\mathcal{C}_{0}$ has finite character:** If $X$ is not contained in $P$, some singleton subset is also not contained in $P$, so both sides are false. Use `def.finchar` to check the remaining case; suppose $X\subseteq P$. $X \cup C_{0}$ is a chain $\iff$ any two elements of $X \cup C_{0}$ are comparable. Elements within $C_{0}$ are already comparable, so this is equivalent to the following: any two elements in $X$ are comparable, and every element of $X$ is comparable with every element of $C_{0}$. Each condition involves at most two elements of $X$; hence it is equivalent to every finite subset of $X$, denoted $F$, making $F \cup C_{0}$ a chain, i.e. every finite subset belongs to $\mathcal{C}_{0}$.

> continued in proofs/eq.hausdorff-tukey.en.5.md
