# 沿约束图构造曲线，再将微分通过约束导数分解
`imp.lagrange-multiplier` · 推出 · strong 边 · 根 `../`

`thm.regular-value` 正则值原像定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.fermat` Fermat 引理 + `thm.rank-nullity` 秩-零化度定理 + `def.gradient` 梯度 + `prop.det-invertible` 行列式非零与可逆性 → `thm.lagrange-multiplier` Lagrange 乘子法

因 $Dg(a)$ 满秩，有一个 $m$ 阶子式在 $a$ 处非零。由 $Dg$ 连续，可缩至开邻域 $O\ni a$ 使此子式始终非零。于是 $0$ 是 $g|_O$ 的正则值。

正则值定理给出 $M\cap O$ 在 $a$ 附近的图表示，重排坐标后写为 $\varphi(u)=(u,h(u))$，其中 $u$ 在 $\mathbb R^{n-m}$ 的开集中，$\varphi(u_0)=a$。由 $g\circ\varphi=0$ 和链式法则，$\operatorname{im}D\varphi(u_0)\subseteq\ker Dg(a)$。左边因前 $n-m$ 个分量为恒等而维数为 $n-m$，右边由秩与零化度公式也为 $n-m$，故两者相等。

> 续见 proofs/imp.lagrange-multiplier.2.md
