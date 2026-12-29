# 沿坐标折线逐段应用中值定理
`imp.continuous-partials` · 推出 · strong 边 · 根 `../`

`def.total-differential` 可微与全微分 + `def.partial-derivative` 偏导数 + `thm.mvt` Lagrange 中值定理 → `thm.continuous-partials-differentiable` 偏导连续蕴含可微

设各偏导在 $a$ 的邻域存在且在 $a$ 连续。对充分小的 $h$，置 $a_j=a+\sum_{\ell=1}^j h_\ell e_\ell$，折线各段都在 $U$ 内。对每个分量和每一段分别用一元中值定理，得 $f_i(a_j)-f_i(a_{j-1})=h_j\partial_j f_i(\xi_{ij})$，其中 $\xi_{ij}$ 在该段上，零长度段取端点。

令 $\varepsilon(h)=\max_{i,j}|\partial_j f_i(\xi_{ij})-\partial_j f_i(a)|$。所有中间点距 $a$ 不超过 $\|h\|$，故 $\varepsilon(h)\to0$。逐段相加并减去线性项 $\sum_j h_j\partial_j f_i(a)$ 后，各分量误差至多 $\varepsilon(h)\sum_j|h_j|\le n\varepsilon(h)\|h\|$，故向量误差为 $o(\|h\|)$。
