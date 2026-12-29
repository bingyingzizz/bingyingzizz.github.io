# 把 $f'$ 取作坐标，常秩推出其余分量只依赖 $y'$，再作平移式拉直
`imp.rank-theorem` · 推出 · strong 边 · 根 `../`

`thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.mean-value-multi` 多元中值定理 + `thm.rank-row-col` 行秩 = 列秩 + `prop.det-invertible` 行列式非零与可逆性 → `cor.rank-theorem` 常秩定理

$$
\begin{pmatrix}I_r&0\\D_{y'}\widehat f&D_{y''}\widehat f\end{pmatrix}.
$$

该矩阵的秩为 $r+\operatorname{rank}D_{y''}\widehat f$。于是 $D_{y''}\widehat f=0$。因 $B''$ 凸，对固定 $y'$ 沿任意线段用 `thm.mean-value-multi`，得到 $\widehat f(y',y'')=h(y')$。

> 续见 proofs/imp.rank-theorem.4.md
