# imp.filtered-exact · implication · draft translation

**Equalizers.** Suppose $E_{i} = \{x \in X_{i} \mid f_{i}x = g_{i}x\}$. The map $\varinjlim E_{i} \to \varinjlim X_{i}$ is injective: if two elements agree at a stage, the equal representatives are still in $E$. If $[x]$ satisfies $[f x] = [g x]$, there exists $\alpha, \beta : i \to k$ such that $\alpha f x = \beta g x$; choose $w : k \to l$ such that $w\alpha = w\beta =: \gamma$ to obtain $f(\gamma x) = \gamma f x = \gamma g x = g(\gamma x)$. Hence $\gamma x \in E_{l}$ and it represents $[x]$.

Therefore $\varinjlim : \mathbf{Set}^{I} \to \mathbf{Set}$ preserves finite limits. $\blacksquare$

[Chinese original](./imp.filtered-exact.md)
