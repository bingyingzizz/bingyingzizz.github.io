# imp.bw-heineborel · implication · draft translation

thm.bolzano-weierstrass + thm.metric-compact-equiv + prop.compact-subset-closed + def.compact ⇒ cor.heine-borel

Bolzano–Weierstrass and three equivalent characterizations of compactness $\implies$ Heine–Borel

Use sequential compactness via the three equivalent characterizations of compactness: in a metric space, $K$ is compact $\iff K$ is sequentially compact.

**($\Longleftarrow$)** Suppose $K \subseteq \mathbb{R}^{n}$ is bounded and closed.

In $K$, take any sequence $\{x_k\}$.

It is bounded as a sequence in $\mathbb{R}^{n}$, so the $\mathbb{R}^{n}$ version of Bolzano–Weierstrass gives a subsequence converging to some point $x$.

Since $K$ is closed, $x \in K$.

Thus $K$ is sequentially compact and therefore compact.

> continued in proofs/imp.bw-heineborel.en.2.md
