# 局部存在 $+$ 紧性 $\implies$ 有限端点必逃逸，紧流形上处处完备
`imp.mf2-flow-complete` · 推出 · strong 边 · 根 `../`

`def.maximal-flow` 极大流 + `thm.flow-local` 局部流 + `thm.maximal-flow` 极大流定理 + `def.compact` 紧 → `thm.flow-complete` 流完备性

若某个 $t\in J_q$ 满足 $\gamma_q(t)\in K$，则由上述拼接和唯一性，$(t-\delta,t+\delta)\subseteq J_q$。于是右端点有限时，所有 $b_q-\delta<t<b_q$ 的时刻都不可能落在 $K$ 内。左端点有限时同理使用 $a_q<t<a_q+\delta$。空集的情形显然。

由 $\mathcal W=\bigcup_{q\in M}J_q\times\{q\}$ 得完备判据。若 $M$ 紧，取 $K=M$，曲线不可能避开它，因此两端都无限。∎
