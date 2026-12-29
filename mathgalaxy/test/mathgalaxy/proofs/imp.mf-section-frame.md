# 由整体标架构造逐纤维可逆的丛同态
`imp.mf-section-frame` · 推出 · strong 边 · 根 `../`

`def.bundle-section` 丛的截面 + `def.vector-bundle` 向量丛 + `prop.bundle-isomorphism-criterion` 丛同构的逐纤维判据 → `prop.bundle-section-frame` 整体标架判据

平凡化下截面的和及光滑函数倍按分量计算，故仍光滑。模公理逐纤维成立。平凡丛的常值标准基截面经丛同构传到 $E$ 即为整体标架。反之给定标架 $s_1,\ldots,s_k$，令
$$F(p,a)=\sum_i a_i s_i(p).$$
在任一局部平凡化下 $F$ 写作 $(p,a)\mapsto(p,A(p)a)$，列为各截面的分量。各列均为光滑的 $\mathbb K$ 值分量函数，故 $F:M\times\mathbb K^k\to E$ 是光滑向量丛同态。逐点成基保证每个 $F_p$ 是 $\mathbb K$ 线性同构。由 `prop.bundle-isomorphism-criterion`，$F$ 是丛同构。任意截面经 $F^{-1}$ 对应于唯一的光滑 $\mathbb K^k$ 值函数，其各分量就是标架下唯一的一组光滑系数，故标架是模基。秩一时单个非零向量即为基；秩零时取空标架。
