# 对上链复形用两次蛇引理
`imp.long-exact` · 推出 · strong 边 · 根 `../`

`prop.complex-limits` 复形的逐项极限与余极限 + `thm.snake-lemma` 蛇引理 + `prop.cohomology-exact-sequence` 相邻上同调的正合列 + `prop.cohomology-on-homotopy` 上同调的加法性 → `thm.long-exact` 长正合列

第二式，$\bar d\bar\ell:T\to Z^{n+1}(L)$ 等于 $k$ 与 $i$ 诱导的 $Z^{n+1}(K)\to Z^{n+1}(L)$ 的复合，因为再复合单态射 $Z^{n+1}(L)\hookrightarrow L^{n+1}$ 后两者都是 $d_L^n\ell$。这正是 `imp.snake-lemma` 所证计算规则的两个条件，故 $\delta q_Mt=q_Kk$。

> 续见 proofs/imp.long-exact.10.md
