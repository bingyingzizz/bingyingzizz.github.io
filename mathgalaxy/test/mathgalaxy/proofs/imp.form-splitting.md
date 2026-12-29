# 在子空间中解出配对相同的向量
`imp.form-splitting` · 推出 · strong 边 · 根 `../`

`def.nondegenerate-form` 双线性型的非退化性 + `cor.linear-full-rank` 秩与单满射判据 + `prop.dual-basis-expansion` 对偶基展开与对偶空间的维数 + `prop.alternating-sign` 交错性与置换变号 → `prop.form-splitting` 非退化子空间的正交分解

对称型交换两个输入不变，交错型由交错性与置换变号可知交换后变号。因此两个方向的正交条件等价。映射 $U\to U^\ast$，$u\mapsto\beta(u,-)|_U$ 由非退化性可知单射。由对偶基，两个空间同维，故秩与单满射判据给出满射。任取 $v\in V$，有唯一 $u\in U$ 使 $\beta(u,-)|_U=\beta(v,-)|_U$。于是 $v-u$ 属于正交补，且分解唯一。若 $z$ 在正交补中且与整个正交补正交，它也与 $U$ 正交，故与全空间正交。环境型非退化时便有 $z=0$。
