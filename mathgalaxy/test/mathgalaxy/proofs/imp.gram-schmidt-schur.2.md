# 用 Gram–Schmidt 保持不变子空间并递归压缩
`imp.gram-schmidt-schur` · 推出 · strong 边 · 根 `../`

`thm.vsbasis` 基扩充定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.fundamental-algebra` 代数基本定理 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.schur-triangularization` Schur 三角化

将该不变子空间的基扩充为全空间的基，按此顺序做 Gram–Schmidt，前 $d$ 个向量仍张成该子空间，$d=1$ 或 $2$。以此为新基，经过酉相似或正交相似得到 $\begin{pmatrix}B&C\\0&D\end{pmatrix}$。首块 $B$ 表示限制，含选定的特征值或共轭对。换基不改变特征多项式。若首块已占满矩阵，结论成立。否则由分块三角矩阵的行列式公式，特征多项式是两块特征多项式之积。对 $D$ 按余下次序归纳，再以分块对角换基 $\operatorname{diag}(I_d,V)$ 拼接。
