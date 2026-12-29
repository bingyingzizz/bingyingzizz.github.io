# 延长素数阶基向量，分裂出全部挠元
`imp.divisible-group-classification` · 推出 · strong 边 · 根 `../`

`def.divisible-group` 可除群 + `thm.vsbasis` 基扩充定理 + `prop.prufer-realizations-divisible` Prüfer 群的模型与可除性 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.injective-splitting` 内射的单射可裂 + `thm.dimension` 维数良定义 → `thm.divisible-group-classification` 可除群分类

**从素数阶元素出发。** 设 $D$ 可除。对每个素数 $p$，$D[p]$ 上的整数乘法经模 $p$ 下降为域作用。按 `thm.vsbasis` 取基 $(x_{pj,1})_{j\in J_p}$，由可除性递取 $px_{pj,k+1}=x_{pj,k}$。于是 $x_{pj,k}$ 的阶为 $p^k$。把 $a/p^k+\mathbb Z$ 送到 $a x_{pj,k}$，同一层改代表或把分母升高一层都不改变像。各层映射单，故每条链给出一个 Prüfer 子群。

> 续见 proofs/imp.divisible-group-classification.2.md
