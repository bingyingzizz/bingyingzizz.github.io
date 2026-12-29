# 考察转移映射的末坐标在边界处的极值
`imp.manifold-boundary` · 推出 · strong 边 · 根 `../`

`def.boundary-manifold` 带边流形 + `thm.chain-rule-multi` 多元链式法则 + `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 → `prop.manifold-boundary` 边界的流形结构

设 $x=\varphi(p)$，则 $x^n=0$ 且 $h(x)^n=0$。由第 1 条，$h^n$ 在 $\{x^n=0\}$ 上恒为零，所以对 $j<n$ 有 $\partial h^n/\partial x^j(x)=0$。又 $h^n\le0$ 在 $x^n\le0$ 的一侧成立，且在 $x$ 处取值零，所以 $\partial h^n/\partial x^n(x)\ge0$。$Dh(x)$ 可逆，它的末行只有末项可能非零，所以这一项为正。换卡时，新的末坐标分量为 $\frac{\partial h^n}{\partial x^n}(x)\,v^n$，与 $v^n$ 同号。∎
