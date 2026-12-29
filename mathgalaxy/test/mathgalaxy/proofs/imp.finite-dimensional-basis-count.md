# 与一组基作 Steinitz 交换
`imp.finite-dimensional-basis-count` · 推出 · strong 边 · 根 `../`

`thm.steinitz` Steinitz 交换引理 + `def.vector-space-dimension` 向量空间的维数 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 → `prop.finite-dimensional-basis-count` 有限维空间中按个数判定基

由维数的定义，取 $V$ 的一组有 $n$ 个向量的基，任意排成表 $E$。它既线性无关又生成 $V$。

**线性无关的表。** 设 $S$ 是有 $k$ 个向量的线性无关表。对 $S$ 与生成表 $E$ 用 Steinitz 交换引理，得 $k\le n$。若 $k=n$，交换时删去 $E$ 的全部向量而换入 $S$，所得的表就是 $S$，它仍生成 $V$。故 $S$ 是有序基。

> 续见 proofs/imp.finite-dimensional-basis-count.2.md
