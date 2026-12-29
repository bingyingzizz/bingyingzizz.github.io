# 检验列向量两两配对，再检验核
`imp.symplectic-group` · 推出 · strong 边 · 根 `../`

`prop.form-coordinates` 双线性型的坐标与合同换基 + `def.symplectic-matrix` 辛矩阵与辛群 + `cor.linear-full-rank` 秩与单满射判据 → `prop.symplectic-group` 辛矩阵与辛基的变换

记 $A$ 的转置为 $A^{\mathsf T}$。由双线性型的坐标公式，$\omega(Ax,Ay)=x^{\mathsf T}A^{\mathsf T}J_0Ay$。令 $x,y$ 遍历标准基向量，得到保持配对恰好要求列向量的配对表是 $J_0$。由标准矩阵 $J_0^2=-I_{2n}$，标准辛形式非退化。若 $Ax=0$，则 $\omega(x,y)=0$ 对所有 $y$ 成立，非退化性给出 $x=0$。秩与单满射判据说明 $A$ 可逆，所以这些列确实构成基。

恒等变换保持配对，两个保持配对的变换复合后仍保持配对。把 $x,y$ 换成 $A^{-1}u,A^{-1}v$，即得逆变换也保持配对。结合律来自矩阵乘法。
