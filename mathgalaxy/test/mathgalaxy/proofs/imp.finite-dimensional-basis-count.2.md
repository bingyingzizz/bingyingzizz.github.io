# 与一组基作 Steinitz 交换
`imp.finite-dimensional-basis-count` · 推出 · strong 边 · 根 `../`

`thm.steinitz` Steinitz 交换引理 + `def.vector-space-dimension` 向量空间的维数 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 → `prop.finite-dimensional-basis-count` 有限维空间中按个数判定基

**生成表。** 设 $T$ 是有 $m$ 个向量的生成表。对线性无关表 $E$ 与 $T$ 用 Steinitz 交换引理，得 $n\le m$。设 $m=n$。若 $T$ 线性相关，取一个非平凡关系和其中一个非零系数，由 `prop.vector-scalar-laws` 乘以它的逆，就把这个位置上的向量写成其余位置上向量的线性组合。删去这个位置后，剩下的 $n-1$ 个向量仍生成 $V$，与生成表至少有 $n$ 个向量矛盾。故 $T$ 

> 续见 proofs/imp.finite-dimensional-basis-count.3.md
