# 把 $f'$ 取作坐标，常秩推出其余分量只依赖 $y'$，再作平移式拉直
`imp.rank-theorem` · 推出 · strong 边 · 根 `../`

`thm.inverse-function` 逆映射定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.mean-value-multi` 多元中值定理 + `thm.rank-row-col` 行秩 = 列秩 + `prop.det-invertible` 行列式非零与可逆性 → `cor.rank-theorem` 常秩定理

**第四步：值域坐标。** 令 $\psi(z',z'')=(z',z''-h(z'))$，它是 $C^1$ 微分同胚：固定第二组自变量即可看出上一步得到的函数连续可微；逆映射保留第一组坐标，在第二组坐标加回同一函数值即可。若 $f$ 为 $C^k$，由逆映射定理的新坐标及其逆也为 $C^k$。固定第二组变量所取的限制及其后的减法同样保持这个光滑度。上述推导也适用于空坐标块，秩为零时第一组坐标为空。于是

$$
(\psi\circ f\circ\varphi^{-1})(y',y'')=(y',0),
$$

即所求标准形。∎

> 定义域坐标是 $\varphi=\Phi$，值域坐标是 $\psi(z',z'')=(z',z''-h(z'))$。
