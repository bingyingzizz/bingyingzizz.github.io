# 在复数域上分解并比较系数
`imp.derived-charpoly-splits` · 推出 · strong 边 · 根 `../`

`thm.fundamental-algebra` 代数基本定理 + `prop.char-poly-basic` 特征多项式的系数与根 → `prop.char-poly-splits` 复特征多项式的分解与根的和、积

重根按重数计。特征多项式的根恰好是 $T$ 的特征值、重数就是**代数重数**，于是「$T$ 在 $\mathbb{C}$ 上恰有 $n$ 个特征值（计重数）」。

由 `prop.char-poly-basic`，次高次项系数为负迹；常数项为 $(-1)^n\det T$。比较分解式相应的系数，得 $\sum_j \lambda_j = \operatorname{tr}T$、$\prod_j \lambda_j = \det T$ —— 即「迹 = 特征值之和、行列式 = 特征值之积」，不必真的解出特征值。∎

> 同一论证适用于任意代数闭域。实系数特征多项式在实数域上未必分裂，例如平面上旋转 $\pi/2$ 的特征多项式为 $x^2+1$。
