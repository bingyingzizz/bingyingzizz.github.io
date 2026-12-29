# Levi-Civita 联络的 Christoffel 公式　`prop.levi-civita-christoffel-formula`　·　说明
根 `../`

在坐标标架下，向量场两两对易，Koszul 公式的三个 Lie 括号项消失，留下三个度量导数项 $\partial_i g_{j\ell}+\partial_j g_{i\ell}-\partial_\ell g_{ij}$。在由光滑截面逐点组成单位正交基的局部标架下恰恰相反：度量分量恒定，但括号未必为零。

有限阶情形：只要在坐标中度量正定且至少为 $C^1$，同一公式仍给出连续的联络系数；对于 $C^2$ 正则曲面的一阶基本形式，这是参数坐标中的有限阶公式，不要求曲面已经有光滑结构。不能由这种正则性推出测地线的光滑初值依赖性。

这些公式是指定度量的 Levi-Civita 联络的性质，不适用于任意仿射联络的坐标系数。在光滑浸入曲面情形，`prop.surface-induced-metric` 说明度量矩阵是第一基本形式的系数矩阵，代入本公式得到曲面的联络系数。
