# 将单位元处的基作左不变延拓
`imp.lie-group-parallelizable` · 推出 · strong 边 · 根 `../`

`def.lie-group` Lie 群 + `prop.left-invariant-fields` 左不变场的求值与括号 + `prop.parallelizable-criterion` 可平行化的判据 → `prop.lie-group-parallelizable` Lie 群可平行化

设 $G$ 是 $n$ 维 Lie 群，$v_1,\ldots,v_n$ 是 $T_eG$ 的一组基。由 `prop.left-invariant-fields`，$X_j(g)=\mathrm d(L_g)_e(v_j)$ 是光滑向量场。左平移 $L_g$ 是微分同胚，$\mathrm d(L_g)_e$ 是线性同构，所以 $X_1(g),\ldots,X_n(g)$ 是 $T_gG$ 的一组基。由 `prop.parallelizable-criterion`，$G$ 可平行化。∎
