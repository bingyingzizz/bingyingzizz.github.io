# eq.zorn-hausdorff · equivalence · draft translation

1. By `thm.hausdorff` (take $C_{0} = \emptyset$), $P$ has a maximal chain $M$.
2. Since $M$ is a chain, it has an upper bound $u \in P$ by hypothesis.
3. **Claim: $u$ is maximal.** Otherwise there exists $v \in P$ such that $u \prec v$.

Then $M \cup \{v\}$ is still a chain: for any $m \in M$, $m \preceq u \prec v$ and transitivity give $m \preceq v$, so $m$ and $v$ are comparable.

If $v\in M$, the upper-bound condition would yield $v\preceq u$, contradicting $u\prec v$. Therefore $M \subset M \cup \{v\}$ is a larger chain, contradicting the maximality of $M$.

Thus $u$ is a maximal element of $P$. ∎

[Chinese original](./eq.zorn-hausdorff.md)
