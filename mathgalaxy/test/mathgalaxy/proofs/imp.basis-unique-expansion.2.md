# 比较两组系数之差
`imp.basis-unique-expansion` · 推出 · strong 边 · 根 `../`

`def.vs` 代数基 + `def.vector-space` 向量空间 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 → `prop.basis-unique-expansion` 基的唯一表示判据

反之，表示存在说明 $S$ 生成 $V$。若 $S$ 中有限多个两两不同的向量满足一个线性关系，把其余系数取为零，就得到零向量的一个表示。全零系数族也表示零向量，由唯一性，该关系的系数全为零。故 $S$ 线性无关，从而是基。

> **结论。**

向量空间 $V$ 的子集 $S$ 是基，当且仅当每个 $v\in V$ 恰有一族标量 $(a_s)_{s\in S}$ 满足 $v=\sum_{s\in S}a_s\,s$ 且支撑 $\{s\in S:a_s\ne 0\}$ 有限。
