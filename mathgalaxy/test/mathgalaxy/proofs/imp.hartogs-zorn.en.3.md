# imp.hartogs-zorn · implication (derived) · draft translation

When $S(p[\alpha])$ is nonempty, $p(\alpha)$ is strictly greater than every earlier term. The fallback value $\varphi(P)$ ensures that the recursion is defined for all initial segments.

**④ Strict growth must stop.** If every $\alpha<\kappa$ satisfies $S(p[\alpha])\ne\emptyset$, then $p$ is strictly increasing, giving an injection from $\kappa$ into $P$, contrary to `thm.hartogs`. Hence there exists a least $\alpha_0<\kappa$ such that $S(p[\alpha_0])=\emptyset$.

**⑤ Stopping gives a maximal element:** Put $C = \{ p(\beta ) : \beta < \alpha _{0} \}$. This is a chain in $P$ (indeed, strictly increasing), so by hypothesis it has an upper bound $u \in P$.

> continued in proofs/imp.hartogs-zorn.en.4.md
