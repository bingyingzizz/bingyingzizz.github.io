# 用反射把不变直线或实不变平面移到坐标轴上
`imp.fa-schur` · 推出 · strong 边 · 根 `../`

`thm.fundamental-algebra` 代数基本定理 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `thm.schur-triangularization` Schur 三角化

在所选不变子空间内取单位向量 $x$，乘以单位模标量，使首坐标为非负实数。若 $x\ne e_1$，令 $w=x-e_1$，则 $H=I-2ww^{\dagger}/(w^{\dagger}w)$ 满足 $H^{\dagger}=H$、$H^2=I$，且 $w^{\dagger}w=2w^{\dagger}x$，所以 $Hx=e_1$。若 $x=e_1$ 就取恒等变换。对实不变平面先如此处理一个方向，再把平面内另一独立向量去掉首坐标并在后面坐标中同样反射到第二轴。所有实情形的变换都可取实正交。

> 续见 proofs/imp.fa-schur.3.md
