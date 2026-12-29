# 沿特征函数拉回真值，再把变量移入指数
`imp.set-power-object` · 推出 · strong 边 · 根 `../`

`prop.set-mono-epi` 集合范畴中的单态射与满态射 + `prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `prop.currying` 函数的柯里化 + `prop.power-classifier-exponential` 幂对象与指数对象 → `prop.set-power-object` 集合范畴的子对象分类子与幂对象

由 `prop.set-mono-epi`，代表 $X$ 的子对象的单态射 $m:A\to X$ 是单射。把陪域限制到像 $S=m(A)$ 就得到双射 $A\to S$，所以 $m$ 与包含映射 $S\hookrightarrow X$ 代表同一个子对象。两个包含映射若在 $X$ 上同构，像必相同，所以这样的 $S$ 唯一。

> 续见 proofs/imp.set-power-object.2.md
