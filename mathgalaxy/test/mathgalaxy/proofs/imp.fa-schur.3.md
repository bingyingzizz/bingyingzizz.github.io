# 用反射把不变直线或实不变平面移到坐标轴上
`imp.fa-schur` · 推出 · strong 边 · 根 `../`

`thm.fundamental-algebra` 代数基本定理 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.schur-triangularization` Schur 三角化

于是经酉或正交相似后得到分块上三角阵，首块是该不变子空间上的限制。换基不改变特征多项式。若还有余块，对新基下的 $tI-A$ 用分块三角矩阵的行列式公式，特征多项式按对角块相乘，故余块恰保留其余特征值及重数。只在余块上继续归纳即可。
