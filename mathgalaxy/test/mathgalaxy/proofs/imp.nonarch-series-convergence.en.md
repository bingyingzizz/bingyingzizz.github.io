# imp.nonarch-series-convergence · implication · draft translation

def.nonarch-absolute-value + def.complete + def.metric-convergence ⇒ prop.nonarch-series-convergence

Control tails by the strong triangle inequality and apply completeness

Write $s_N=\sum_{k=1}^{N}x_k$. If $s_N\to s$, then for $n\ge2$ the `def.nonarch-absolute-value` gives
$$|x_n|=|s_n-s_{n-1}|\le\max(|s_n-s|,|s_{n-1}-s|)\to0.$$
Conversely, if $|x_n|\to0$, repeated application of the strong triangle inequality gives, for $m>n$,
$$|s_m-s_n|\le\max_{n<k\le m}|x_k|.$$
Given $\varepsilon>0$, all sufficiently late terms satisfy $|x_k|<\varepsilon$, so the partial sums form a Cauchy sequence. By `def.complete`, this sequence converges in $K$.

[Chinese original](./imp.nonarch-series-convergence.md)
