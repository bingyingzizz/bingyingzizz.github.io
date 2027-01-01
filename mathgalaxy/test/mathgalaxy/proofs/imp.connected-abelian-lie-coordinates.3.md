# 把单参数子群合成，再确定离散核的秩
`imp.connected-abelian-lie-coordinates` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `thm.flow-local` 局部流 + `thm.inverse-function` 逆映射定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `cor.pid-fg-torsionfree-free` 主理想整环上有限生成无挠模自由 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.circle-group-quotient` 圆群的指数商表示 + `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠 → `lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标

令 $e_L(t)=\prod_i\gamma_i(t_i)$。交换性使它成为光滑群同态。原点处微分将第 $i$ 个标准基向量送到 $v_i$，故在坐标中用 `thm.inverse-function` 得原点附近的局部微分同胚，平移后处处如此。由 `prop.lie-local-diffeomorphism-covering`，它是满射覆叠同态，核闭且离散。若 $d=0$，连通离散群只有一个点，结论同样成立。

> 续见 proofs/imp.connected-abelian-lie-coordinates.4.md
