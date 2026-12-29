# 把 $f'$ 取作坐标，常秩推出其余分量只依赖 $y'$，再作平移式拉直
`imp.rank-theorem` · 推出 · strong 边 · 根 `../`

`thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.mean-value-multi` 多元中值定理 + `thm.rank-row-col` 行秩 = 列秩 + `prop.det-invertible` 行列式非零与可逆性 → `cor.rank-theorem` 常秩定理

该矩阵可逆。由逆映射定理，$\Phi$ 在 $a$ 附近是 $C^1$ 微分同胚。缩小邻域后，可将其像取为乘积凸邻域 $B'\times B''$。记 $\varphi=\Phi$。在新坐标下

$$(f\circ\varphi^{-1})(y',y'')=(y',\widehat f(y',y'')),$$

其中 $y'\in B'$、$y''\in B''$。

**第三步：$\widehat f$ 不依赖 $y''$。** 由链式法则，

$$
D(f\circ\varphi^{-1})(y)=Df(\varphi^{-1}(y))\,D\varphi^{-1}(y).
$$

因为 $D\varphi^{-1}(y)$ 可逆，复合映射的秩等于 $Df(\varphi^{-1}(y))$ 的秩，按常秩假设恒为 $r$。另一方面，其矩阵为

> 续见 proofs/imp.rank-theorem.3.md
