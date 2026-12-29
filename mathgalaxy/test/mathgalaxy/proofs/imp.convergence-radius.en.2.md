# imp.convergence-radius · implication (derived) · draft translation

**Determining the bounded range.** If $0<s<R$, then $L<1/s$. By `def.limsup-liminf`, eventually $\sqrt[n]{|a_n|}<1/s$. By strict monotonicity of `thm.nth-root`, $|a_n|s^n<1$ (also when the coefficient is zero). Including the finitely many initial terms still gives a bounded sequence, hence $s\in B$. If $s>R$, choose a finite number satisfying $1/s<c<L$; infinitely many $n$ satisfy $\sqrt[n]{|a_n|}>c$. For those $n$, by `thm.bernoulli` we have
$$|a_n|s^n>(cs)^n\ge 1+n(cs-1),$$
so $s\notin B$. These two arguments include the respective nonempty ranges when $L=0$ and $L=+\infty$.

> continued in proofs/imp.convergence-radius.en.3.md
