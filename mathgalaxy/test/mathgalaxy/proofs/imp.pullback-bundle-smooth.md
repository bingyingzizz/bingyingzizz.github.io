# 将局部平凡化拉回并比较复合的坐标
`imp.pullback-bundle-smooth` · 推出 · strong 边 · 根 `../`

`def.pullback-bundle` 拉回丛 + `def.smooth-map` 光滑映射 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合

设 $\Phi_{\alpha,p}:E_p\to\mathbb K^k$ 是原丛的局部平凡化在纤维上的线性坐标。对 $x\in f^{-1}(U_\alpha)$，令 $L_{\alpha,x}(x,e)=\Phi_{\alpha,f(x)}(e)$。换图为 $G_{\alpha\beta}(x)=g_{\alpha\beta}(f(x))$，由光滑映射的复合而光滑。用 `lem.bundle-structure-from-trivializations` 得到唯一的光滑向量丛结构。依 `def.pullback-bundle` 的局部平凡化与逆公式，这些局部平凡化原本就是子空间拓扑下的同胚，故所得拓扑不变。在任一光滑丛结构中，指定标架光滑等价于对应坐标平凡化光滑：与任一光滑平凡化比较，变换矩阵的列是该标架的光滑分量，矩阵处处可逆；

> 续见 proofs/imp.pullback-bundle-smooth.2.md
