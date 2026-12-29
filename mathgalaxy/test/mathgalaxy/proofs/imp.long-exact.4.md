# 对上链复形用两次蛇引理
`imp.long-exact` · 推出 · strong 边 · 根 `../`

`prop.complex-limits` 复形的逐项极限与余极限 + `thm.snake-lemma` 蛇引理 + `prop.cohomology-exact-sequence` 相邻上同调的正合列 + `prop.cohomology-on-homotopy` 上同调的加法性 → `thm.long-exact` 长正合列

**第二次。** 微分诱导交换图，两行
$$K^{n}/B^{n}(K) \to L^{n}/B^{n}(L) \to M^{n}/B^{n}(M) \to 0, \qquad 0 \to Z^{n+1}(K) \to Z^{n+1}(L) \to Z^{n+1}(M)$$
上行用第一步的 $n-1$ 次余核列，下行用 $n+1$ 次核列。由`prop.cohomology-exact-sequence`，竖直态射 $\bar d$ 的核是 $H^{n}$，余核是 

> 续见 proofs/imp.long-exact.5.md
