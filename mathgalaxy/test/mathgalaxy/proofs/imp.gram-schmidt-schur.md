# 用 Gram–Schmidt 保持不变子空间并递归压缩
`imp.gram-schmidt-schur` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.fundamental-algebra` 代数基本定理 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.schur-triangularization` Schur 三角化

按阶数归纳，零阶显然。代数基本定理与特征多项式的根判据保证非空复谱。复情形取指定次序的首个特征值及相应特征直线。实情形若有实特征值，取相应实特征直线。否则取复特征向量 $x+iy$，特征值为 $a+ib$，$b\ne0$。由 $Ax=ax-by$、$Ay=bx+ay$ 得实不变平面。这里 $x,y$ 必独立，否则某个非零实向量会有非实特征值。

> 续见 proofs/imp.gram-schmidt-schur.2.md
