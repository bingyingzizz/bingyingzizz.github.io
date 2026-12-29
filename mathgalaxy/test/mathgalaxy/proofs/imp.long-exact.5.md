# 对上链复形用两次蛇引理
`imp.long-exact` · 推出 · strong 边 · 根 `../`

`prop.complex-limits` 复形的逐项极限与余极限 + `thm.snake-lemma` 蛇引理 + `prop.cohomology-exact-sequence` 相邻上同调的正合列 + `prop.cohomology-on-homotopy` 上同调的加法性 → `thm.long-exact` 长正合列

$H^{n+1}$。蛇引理给出正合列
$$H^{n}(K) \to H^{n}(L) \to H^{n}(M) \xrightarrow{\ \delta\ } H^{n+1}(K) \to H^{n+1}(L) \to H^{n+1}(M).$$
其中除 $\delta$ 外的箭头由 $i,p$ 在核、余核上诱导，按 `prop.cohomology-on-homotopy` 中诱导态射的唯一性，它们就是 $H^n(i),H^n(p)$ 与 

> 续见 proofs/imp.long-exact.6.md
