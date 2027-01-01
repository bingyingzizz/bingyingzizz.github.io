# 联络形式　`def.connection-form`　·　说明
根 `../`

在适配标架中，切向的 $2\times2$ 块描述曲面上的 Levi-Civita 联络，与坐标标架下的 Christoffel 符号对应。$\omega^1_{\ 3},\omega^2_{\ 3}$ 记录法向的变化，与第二基本形式有关。

一般基按展开式定义系数，不能直接以内积读出。其 Gram 矩阵 $g$ 满足 $\mathrm dg=\omega^{\mathsf T}g+g\omega$。正交归一时 $g=I$，故联络矩阵反对称。反对称并不推出正交归一，恒定的非正交基的联络矩阵为零。

在光滑情形，完整联络矩阵是环境平凡向量丛的平凡联络在活动标架中的局部矩阵，正是 `def.vector-bundle-connection` 的标架展开。只有适配标架的切向块经切向投影给出曲面的联络。
