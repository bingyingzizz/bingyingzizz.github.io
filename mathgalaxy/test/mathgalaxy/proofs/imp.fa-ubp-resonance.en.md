# imp.fa-ubp-resonance · implication · draft translation

thm.baire + thm.linear-continuous-bounded + prop.operator-norm + def.norm + def.g-delta + def.nowhere-dense + def.meager-set + def.residual-set ⇒ cor.ubp-resonance

Prove that the open set for each threshold is dense

For each positive integer $k$, put
$$\Omega_k=\bigcup_{n\ge1}\{x\in E:\|u_nx\|>k\}.$$
Bounded linear operators are continuous, so each $u_n$ is continuous. The triangle inequality for the norm gives $|\|y\|-\|z\||\le\|y-z\|$, hence the norm is continuous. Consequently each $\Omega_k$ is open, and $R=\bigcap_{k\ge1}\Omega_k$ is a countable intersection of open sets, i.e. a $G_\delta$ set.

> continued in proofs/imp.fa-ubp-resonance.en.2.md
