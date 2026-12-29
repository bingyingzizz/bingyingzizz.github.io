# 图卡相容 $\implies$ 切向量与卡无关，并给出坐标基
`imp.tu-tangent-space` · 推出 · strong 边 · 根 `../`

`def.tangent-space-manifold` 切空间 + `thm.chain-rule-multi` 多元链式法则 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.differentiate-under-integral` 交换极限/导数与积分 → `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画

*(c5) 满射与单射。* 令 $w_{i}:=D(X^{i})$，则 $D_{[\gamma_{w}]}f=\sum_{i}w_{i}\,\partial_{i}f(p)=Df$，所以 $v\mapsto D_{v}$ 是满射。反之，若 $D_{[\gamma_{1}]}=D_{[\gamma_{2}]}$，作用到 $X^{i}$ 上：对小的 $t$ 有 $X^{i}\circ\gamma_{k}(t)=\varphi_{i}(\gamma_{k}(t))-\varphi_{i}(p)$（那里 $\chi=1$），故 $(\varphi_{i}\circ\gamma_{1})'(0)=(\varphi_{i}\circ\gamma_{2})'(0)$，两条曲线在 $p$ 处相切，$v\mapsto D_{v}$ 单射。

∎
