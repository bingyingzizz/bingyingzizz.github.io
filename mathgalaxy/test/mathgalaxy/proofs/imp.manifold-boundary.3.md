# 考察转移映射的末坐标在边界处的极值
`imp.manifold-boundary` · 推出 · strong 边 · 根 `../`

`def.boundary-manifold` 带边流形 + `thm.chain-rule-multi` 多元链式法则 + `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 → `prop.manifold-boundary` 边界的流形结构

由第 1 条，对每张图卡有 $\varphi(U\cap\partial M)=\varphi(U)\cap\{x^n=0\}$。$\varphi(U)$ 是 $\mathbb H^n$ 的开子集，所以这个集合在 $\{x^n=0\}\cong\mathbb R^{n-1}$ 中开。$\varphi$ 的限制是 $U\cap\partial M$ 到它的同胚。两张卡的转移映射是 $h$ 在 $\{x^n=0\}$ 上的限制，它是光滑延拓的限制，因而光滑。Hausdorff 性与第二可数性由子空间继承。因此 $\partial M$ 是 $n-1$ 维光滑流形。边界流形的图卡取值于 $\mathbb R^{n-1}$ 的开集，所以没有边界点。

> 续见 proofs/imp.manifold-boundary.4.md
