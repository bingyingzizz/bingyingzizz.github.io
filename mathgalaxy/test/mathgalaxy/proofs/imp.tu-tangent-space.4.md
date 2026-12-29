# 图卡相容 $\implies$ 切向量与卡无关，并给出坐标基
`imp.tu-tangent-space` · 推出 · strong 边 · 根 `../`

`def.tangent-space-manifold` 切空间 + `thm.chain-rule-multi` 多元链式法则 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.differentiate-under-integral` 交换极限/导数与积分 → `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画

*(c1) 曲线类给出导子。* 给定 $v=[\gamma]$，令 $D_{v}f:=(f\circ\gamma)'(0)$。它与代表元无关：$(f\circ\gamma)'(0)=\mathrm{d}(f\circ\varphi^{-1})_{\varphi(p)}\bigl((\varphi\circ\gamma)'(0)\bigr)$ 只依赖 $v$ 的坐标速度。线性性与 Leibniz 律来自乘积求导：$((fg)\circ\gamma)'(0)=f(p)\,(g\circ\gamma)'(0)+g(p)\,(f\circ\gamma)'(0)$。

> 续见 proofs/imp.tu-tangent-space.5.md
