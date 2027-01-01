# 图卡相容 $\implies$ 切向量与卡无关，并给出坐标基
`imp.tu-tangent-space` · 推出 · strong 边 · 根 `../`

`def.tangent-space-manifold` 切空间 + `thm.chain-rule-multi` 多元链式法则 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.differentiate-under-integral` 积分号下求导 → `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画

*(c4) 展开。* 取 $r,\chi$ 如 (c2)。在凸球 $B:=B(\varphi(p),2r)$ 上
$$f\circ\varphi^{-1}(y)=f(p)+\sum_{i}\bigl(y_{i}-\varphi_{i}(p)\bigr)g_{i}(y),\qquad g_{i}(y)=\int_{0}^{1}\partial_{i}(f\circ\varphi^{-1})\bigl(\varphi(p)+s\,(y-\varphi(p))\bigr)\,\mathrm{d}s,$$
沿线段用微积分基本定理即得上式。各阶导数在局部紧邻域与积分区间的乘积上连续有界，可逐阶在积分号下求导，故 $g_{i}$ 光滑，$g_{i}(\varphi(p))=\partial_{i}f(p)$。令 $X^{i}:=\chi\cdot(x^{i}-x^{i}(p))$、$H_{i}:=\chi\cdot(g_{i}\circ\varphi)$（都在 $\varphi^{-1}(B)$ 外取 

> 续见 proofs/imp.tu-tangent-space.8.md
