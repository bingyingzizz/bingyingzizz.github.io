# imp.taylor-multi · implication · draft translation

$$\varphi^{(j)}(t)=\sum_{i_1,\ldots,i_j=1}^n h_{i_1}\cdots h_{i_j}\partial_{i_1}\cdots\partial_{i_j} f(a+th)\qquad (1\le j\le k+1).$$

**Step two: one-variable Taylor formula.** Apply the one-variable Taylor formula with Lagrange remainder to $\varphi$ on $[0,1]$. There exists $\theta \in (0,1)$ such that

$$\varphi(1) = \sum_{j=0}^{k} \frac{\varphi^{(j)}(0)}{j!} + \frac{\varphi^{(k+1)}(\theta)}{(k+1)!}$$

**Step three: expand into multi-indices.** For $1\le j\le k+1$, continuity of the partial derivatives allows pairwise interchanges of the mixed partial derivatives. Each multi-index contributes $j!/\alpha!$ identical terms, so $\varphi^{(j)}(t)$ equals

> continued in proofs/imp.taylor-multi.en.3.md
