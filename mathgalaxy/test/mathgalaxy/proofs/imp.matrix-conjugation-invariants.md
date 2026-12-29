# 限制到对角矩阵并利用对称多项式基本定理
`imp.matrix-conjugation-invariants` · 推出 · strong 边 · 根 `../`

`def.invariant-polynomial` 不变多项式 + `def.char-poly` 特征多项式 + `thm.schur-triangularization` Schur 三角化 + `thm.diagonalizable` 可对角化判据 → `prop.matrix-conjugation-invariants` 共轭不变多项式的生成元

行列式在相似变换下不变，故每个 $c_j$ 以及它们的多项式都不变。

反过来，将 $P$ 限制在对角矩阵上。置换矩阵的共轭可任意重排对角元，故限制得到对称多项式。对每个齐次分量按字典序取首项，对称性迫使其指数满足 $a_1\ge\cdots\ge a_k$。令 $a_{k+1}=0$，初等对称多项式的乘积 $\prod_{j=1}^k e_j^{a_j-a_{j+1}}$ 具有同一首单项式，系数为一。乘相应系数后减去它，首项严格下降且总次数不变，有限步即消尽。因此原限制是初等对称多项式的多项式 $Q$。因初等对称多项式正是对角阵的 $c_j$，在可对角化的矩阵上 $P=Q(c_1,\ldots,c_k)$。

> 续见 proofs/imp.matrix-conjugation-invariants.2.md
