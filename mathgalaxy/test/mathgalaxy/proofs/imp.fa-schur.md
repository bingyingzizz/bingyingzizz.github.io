# 用反射把不变直线或实不变平面移到坐标轴上
`imp.fa-schur` · 推出 · strong 边 · 根 `../`

`thm.fundamental-algebra` 代数基本定理 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.schur-triangularization` Schur 三角化

对阶数归纳，零阶为空。由特征多项式的根判据和代数基本定理选取一个特征值，复情形取指定次序中的第一个。对复矩阵，或对有实特征值的实矩阵，取相应单位特征向量 $x$，实情形取实向量。实矩阵若没有实特征值，取 $A(u+iv)=(a+ib)(u+iv)$，$b\ne0$。则 $Au=au-bv$、$Av=bu+av$。若实向量 $u,v$ 相关，特征向量将是非零实向量的复数倍，与特征值非实矛盾。因此得到实不变平面。

> 续见 proofs/imp.fa-schur.2.md
