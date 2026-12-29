# 延长素数阶基向量，分裂出全部挠元
`imp.divisible-group-classification` · 推出 · strong 边 · 根 `../`

`def.divisible-group` 可除群 + `thm.vsbasis` 基扩充定理 + `prop.prufer-realizations-divisible` Prüfer 群的模型与可除性 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.injective-splitting` 内射的单射可裂 + `thm.dimension` 维数良定义 → `thm.divisible-group-classification` 可除群分类

**分裂与无挠部分。** 由 `prop.prufer-realizations-divisible`，每个直和项可除。直和中的元素只有有限个非零分量，逐分量取原像并在其余位置填零，故 $S$ 可除。由 `thm.pid-injective-divisible` 与 `prop.injective-splitting`，$D=S\oplus V$。投影把 $D$ 中的除法传到 $V$，故 $V$ 可除。各 $D[p]$ 都在 $S$ 中，故 $V$ 没有素数阶元素，由前面的降阶论证也没有非零挠元。因此 $S$ 恰为 $D$ 的挠子群。

> 续见 proofs/imp.divisible-group-classification.4.md
