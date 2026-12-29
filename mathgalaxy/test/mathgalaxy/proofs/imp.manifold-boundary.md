# 考察转移映射的末坐标在边界处的极值
`imp.manifold-boundary` · 推出 · strong 边 · 根 `../`

`def.boundary-manifold` 带边流形 + `thm.chain-rule-multi` 多元链式法则 + `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 → `prop.manifold-boundary` 边界的流形结构

**第 1 条。** 设 $(U,\varphi)$、$(V,\psi)$ 是两张含 $p$ 的图卡，$x=\varphi(p)$，$h=\psi\circ\varphi^{-1}$。假设 $x^n<0$ 而 $h(x)^n=0$。取以 $x$ 为心的开球 $B$，使它含于 $\{x^n<0\}$ 与 $h$ 的定义域。$h$ 取值于 $\mathbb H^n$，所以函数 $h^n$ 在 $B$ 上不大于零，并在 $x$ 处取到最大值零。于是 $\mathrm d(h^n)_x=0$，$Dh(x)$ 的末行为零，不可逆。

另一方面，$h^{-1}$ 在 $h(x)$ 附近可延拓为欧氏开集上的光滑映射 $k$，在 $x$ 附近有 $k\circ h=\mathrm{id}$。由 `thm.chain-rule-multi`，$Dk(h(x))\,Dh(x)=I$，所以 $Dh(x)$ 可逆。这是矛盾。对 $h^{-1}$ 用同样的论证，就排除另一种不一致。

> 续见 proofs/imp.manifold-boundary.2.md
