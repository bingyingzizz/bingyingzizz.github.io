# 延长素数阶基向量，分裂出全部挠元
`imp.divisible-group-classification` · 推出 · strong 边 · 根 `../`

`def.divisible-group` 可除群 + `thm.vsbasis` 基扩充定理 + `prop.prufer-realizations-divisible` Prüfer 群的模型与可除性 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.injective-splitting` 内射的单射可裂 + `thm.dimension` 维数良定义 → `thm.divisible-group-classification` 可除群分类

将这些映射相加，得到外直和 $S=\bigoplus_p C_{p^\infty}^{(J_p)}$ 到 $D$ 的同态。若核有非零元，其阶为某个有限整数 $n>1$，取素因子 $p\mid n$ 并乘以 $n/p$，便得到核中阶为 $p$ 的元素。但 $S[p]$ 仅由各个 $p$ 分量中的 $1/p+\mathbb Z$ 生成，它们的像恰好是 $D[p]$ 的一组基，矛盾。故可将 $S$ 看作 $D$ 的子群。

> 续见 proofs/imp.divisible-group-classification.3.md
