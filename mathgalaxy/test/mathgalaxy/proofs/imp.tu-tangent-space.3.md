# 图卡相容 $\implies$ 切向量与卡无关，并给出坐标基
`imp.tu-tangent-space` · 推出 · strong 边 · 根 `../`

`def.tangent-space-manifold` 切空间 + `thm.chain-rule-multi` 多元链式法则 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.differentiate-under-integral` 交换极限/导数与积分 → `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画

**(b) 坐标基。** 令 $\Theta : T_{p}M\to\mathbb{R}^{n}$，$[\gamma]\mapsto(\varphi\circ\gamma)'(0)$。按「相切」的定义（在卡里速度相同），$\Theta$ 是单射；它也是满射：对 $w\in\mathbb{R}^{n}$，$\gamma_{w}(t):=\varphi^{-1}\bigl(\varphi(p)+t\,w\bigr)$（$|t|$ 足够小时有定义，因 $\varphi(U)$ 开）满足 $\Theta[\gamma_{w}]=w$。(a) 里的线性运算正是由 $\Theta$ 搬过来的，所以 $\Theta$ 是线性同构，$\dim T_{p}M=n$，而 $\partial_{i}(p)=[\gamma_{e_{i}}]=\Theta^{-1}(e_{i})$ 构成一组基。

**(c) 曲线类与导子一一对应。**

> 续见 proofs/imp.tu-tangent-space.4.md
