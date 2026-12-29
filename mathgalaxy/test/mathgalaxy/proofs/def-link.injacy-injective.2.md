# 对所有协变 Hom 函子检验无环性以判定内射性
`def-link.injacy-injective` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `prop.injective-criterion` 内射对象的判据 + `def.f-acyclic` F-零调对象 + `prop.representable-preserves-limits` 可表函子保所有极限 + `prop.split-exact-biproduct` 分裂引理 → `prop.injective-iff-acyclic` 内射与零调的等价

$\operatorname{Hom}(M,J^\bullet)$ 的一次余循环。由 (3) 它是上边界，即 $j=ds=jps$，因 $j$ 单可消去，得 $ps=1_M$。由 `prop.split-exact-biproduct`，$I$ 是 $J^0$ 的直和因子，沿单态射先向 $J^0$ 延拓再投影回 $I$，即得内射性。

> 只用消解首步的余核作为检验对象，就能使这一步分裂。
