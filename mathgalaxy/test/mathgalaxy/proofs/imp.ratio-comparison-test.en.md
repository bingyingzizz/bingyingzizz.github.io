# imp.ratio-comparison-test · implication · reviewed translation

thm.series-linearity + thm.comparison-test ⇒ prop.ratio-comparison-test

Compare the two series using monotonicity of the ratio of their terms

For $n\ge N$ the hypothesis can be rewritten as $\frac{u_{n+1}}{v_{n+1}}\le\frac{u_n}{v_n}$. Hence for every $n\ge N$,

$$u_n\le C\,v_n,\qquad C=\frac{u_N}{v_N}>0.$$

If $\sum v_n$ converges then $\sum Cv_n$ also converges, since its partial sums are those of $\sum v_n$ multiplied by $C$. Finitely many initial terms do not affect convergence, so `thm.comparison-test` gives convergence of $\sum u_n$. The second assertion is the contrapositive of the first. ∎

[Chinese original](./imp.ratio-comparison-test.md)
